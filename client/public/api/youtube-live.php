<?php
header("Content-Type: application/json; charset=utf-8");

$forceRefresh = isset($_GET["refresh"]) && $_GET["refresh"] === "1";
if ($forceRefresh) {
  header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
} else {
  header("Cache-Control: public, max-age=120");
}

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
  http_response_code(204);
  exit;
}

$CHANNEL_HANDLE = "@gibapodcast";
$CHANNEL_ID = "UCKGhVSRv42sffj9cHEmH_FA";
$CACHE_FILE = __DIR__ . "/youtube-live-cache.json";
$CACHE_TTL = 600; // 10 minutos

if (!$forceRefresh && is_file($CACHE_FILE)) {
  $age = time() - (int)@filemtime($CACHE_FILE);
  if ($age >= 0 && $age < $CACHE_TTL) {
    $cached = @file_get_contents($CACHE_FILE);
    if ($cached) {
      echo $cached;
      exit;
    }
  }
}

function httpGet(string $url, int $timeout = 12): ?string {
  $ch = curl_init($url);
  curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_TIMEOUT => $timeout,
    CURLOPT_CONNECTTIMEOUT => 6,
    CURLOPT_ENCODING => "",
    CURLOPT_HTTPHEADER => [
      "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
      "Accept-Language: pt-BR,pt;q=0.9,en;q=0.8",
      "Cookie: CONSENT=YES+cb; SOCS=CAI",
    ],
  ]);
  $body = curl_exec($ch);
  $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
  if ($code >= 200 && $code < 300 && is_string($body) && strlen($body) > 200) {
    return $body;
  }
  return null;
}

function cleanText(string $text): string {
  $text = html_entity_decode($text, ENT_QUOTES | ENT_HTML5, "UTF-8");
  $text = preg_replace('/[\x{200B}-\x{200D}\x{FEFF}]/u', '', $text);
  $text = preg_replace('/\s+/u', ' ', $text);
  return trim($text);
}

function truncateText(string $text, int $max = 220): string {
  $text = cleanText($text);
  if (mb_strlen($text, "UTF-8") <= $max) return $text;
  $cut = mb_substr($text, 0, $max, "UTF-8");
  $lastSpace = mb_strrpos($cut, " ", 0, "UTF-8");
  if ($lastSpace !== false && $lastSpace > $max - 40) {
    $cut = mb_substr($cut, 0, $lastSpace, "UTF-8");
  }
  return rtrim($cut, " ,.;:-") . "…";
}

function inferGuest(string $title): string {
  if (strpos($title, "|") !== false) {
    $parts = array_values(array_filter(array_map("trim", explode("|", $title))));
    if (count($parts) >= 2) {
      $last = $parts[count($parts) - 1];
      $norm = mb_strtolower($last, "UTF-8");
      if (strpos($norm, "giba podcast") === false && mb_strlen($last, "UTF-8") <= 60) {
        return preg_replace('/^Gilmar Belarmino e\s+/i', '', $last);
      }
    }
  }
  return "GIBA Podcast";
}

function inferCategory(string $title, string $description): string {
  $hay = mb_strtolower($title . " " . $description, "UTF-8");
  if (preg_match('/esporte|atleta|corrida|maratona|nata[çc][ãa]o|ciclismo|treino|sa[úu]de|medicina|revalida|campe[õo]es|qualidade de vida|emagrecimento/u', $hay)) {
    return "Esporte e Qualidade de Vida";
  }
  if (preg_match('/tecnologia|intelig[êe]ncia artificial|\bia\b|software|digital|microsoft|canva|sistema|programa[çc][ãa]o/u', $hay)) {
    return "Tecnologia";
  }
  return "Vida Real";
}

function estimateDateFromRelative(string $metaText): string {
  $m = mb_strtolower($metaText, "UTF-8");
  $now = time();
  if (preg_match('/(\d+)\s*(min|minuto|minutos|h|hora|horas)/u', $m)) {
    return date("Y-m-d", $now);
  }
  if (preg_match('/(\d+)\s*(dia|dias|d)\b/u', $m, $match)) {
    return date("Y-m-d", $now - ((int)$match[1] * 86400));
  }
  if (preg_match('/(\d+)\s*(sem|semana|semanas)/u', $m, $match)) {
    return date("Y-m-d", $now - ((int)$match[1] * 7 * 86400));
  }
  if (preg_match('/(\d+)\s*(m[êe]s|meses)/u', $m, $match)) {
    return date("Y-m-d", $now - ((int)$match[1] * 30 * 86400));
  }
  if (preg_match('/(\d{2})\/(\d{2})\/(\d{4})/', $metaText, $match)) {
    return $match[3] . "-" . $match[2] . "-" . $match[1];
  }
  return date("Y-m-d", $now);
}

// 1. Fetch RSS feed for exact dates and descriptions
$rssMap = [];
$rssXml = httpGet("https://www.youtube.com/feeds/videos.xml?channel_id=" . urlencode($CHANNEL_ID), 10);
if ($rssXml && function_exists("simplexml_load_string")) {
  libxml_use_internal_errors(true);
  $xml = @simplexml_load_string($rssXml);
  if ($xml !== false) {
    $xml->registerXPathNamespace("atom", "http://www.w3.org/2005/Atom");
    $xml->registerXPathNamespace("yt", "http://www.youtube.com/xml/schemas/2015");
    $xml->registerXPathNamespace("media", "http://search.yahoo.com/mrss/");
    foreach ($xml->entry as $entry) {
      $ytChildren = $entry->children("http://www.youtube.com/xml/schemas/2015");
      $mediaChildren = $entry->children("http://search.yahoo.com/mrss/");
      $vid = trim((string)$ytChildren->videoId);
      if (!$vid) continue;
      $pubRaw = trim((string)$entry->published);
      $dateIso = "";
      if ($pubRaw) {
        $ts = strtotime($pubRaw);
        if ($ts !== false) $dateIso = date("Y-m-d", $ts);
      }
      $desc = "";
      if (isset($mediaChildren->group->description)) {
        $desc = cleanText((string)$mediaChildren->group->description);
      }
      $rssMap[$vid] = [
        "title" => cleanText((string)$entry->title),
        "date" => $dateIso,
        "publishedAt" => $pubRaw,
        "description" => $desc,
      ];
    }
  }
}

// 2. Fetch /streams page from @gibapodcast
$streamsHtml = httpGet("https://www.youtube.com/" . $CHANNEL_HANDLE . "/streams", 14);
$parsedStreams = [];

if ($streamsHtml) {
  $jsonStr = null;
  foreach (['var ytInitialData = ', 'window["ytInitialData"] = '] as $marker) {
    $pos = strpos($streamsHtml, $marker);
    if ($pos !== false) {
      $start = $pos + strlen($marker);
      $end = strpos($streamsHtml, ';</script>', $start);
      if ($end !== false) {
        $jsonStr = substr($streamsHtml, $start, $end - $start);
        break;
      }
    }
  }

  if ($jsonStr) {
    $data = json_decode($jsonStr, true);
    $tabs = $data["contents"]["twoColumnBrowseResultsRenderer"]["tabs"] ?? [];
    foreach ($tabs as $tab) {
      $renderer = $tab["tabRenderer"] ?? null;
      if (!$renderer || empty($renderer["selected"])) continue;
      $contents = $renderer["content"]["richGridRenderer"]["contents"] ?? [];

      foreach ($contents as $item) {
        $content = $item["richItemRenderer"]["content"] ?? null;
        if (!$content) continue;

        $videoId = "";
        $title = "";
        $durationText = "";
        $metaParts = [];
        $badgeStyles = [];

        // Format A: newer lockupViewModel
        if (isset($content["lockupViewModel"])) {
          $lvm = $content["lockupViewModel"];
          $videoId = trim((string)($lvm["contentId"] ?? ""));
          $title = cleanText((string)($lvm["metadata"]["lockupMetadataViewModel"]["title"]["content"] ?? ""));

          $rows = $lvm["metadata"]["lockupMetadataViewModel"]["metadata"]["contentMetadataViewModel"]["metadataRows"] ?? [];
          foreach ($rows as $row) {
            foreach (($row["metadataParts"] ?? []) as $part) {
              $t = cleanText((string)($part["text"]["content"] ?? ""));
              if ($t !== "") $metaParts[] = $t;
            }
          }

          $overlays = $lvm["contentImage"]["thumbnailViewModel"]["overlays"] ?? [];
          foreach ($overlays as $ov) {
            $badges = $ov["thumbnailBottomOverlayViewModel"]["badges"] ?? [];
            foreach ($badges as $b) {
              $bText = cleanText((string)($b["thumbnailBadgeViewModel"]["text"] ?? ""));
              $bStyle = (string)($b["thumbnailBadgeViewModel"]["badgeStyle"] ?? "");
              if ($bText !== "") $durationText = $bText;
              if ($bStyle !== "") $badgeStyles[] = $bStyle;
            }
          }
        }
        // Format B: classic videoRenderer
        elseif (isset($content["videoRenderer"])) {
          $vr = $content["videoRenderer"];
          $videoId = trim((string)($vr["videoId"] ?? ""));
          if (isset($vr["title"]["runs"])) {
            $title = cleanText(implode("", array_map(fn($r) => $r["text"] ?? "", $vr["title"]["runs"])));
          } elseif (isset($vr["title"]["simpleText"])) {
            $title = cleanText((string)$vr["title"]["simpleText"]);
          }
          $durationText = cleanText((string)($vr["lengthText"]["simpleText"] ?? ""));
          if (!empty($vr["publishedTimeText"]["simpleText"])) {
            $metaParts[] = cleanText((string)$vr["publishedTimeText"]["simpleText"]);
          }
          if (!empty($vr["upcomingEventData"]["startTime"])) {
            $metaParts[] = "Programado para " . date("d/m/Y, H:i", (int)$vr["upcomingEventData"]["startTime"]);
            $badgeStyles[] = "UPCOMING";
          }
          foreach (($vr["badges"] ?? []) as $b) {
            $st = (string)($b["metadataBadgeRenderer"]["style"] ?? "");
            $lbl = (string)($b["metadataBadgeRenderer"]["label"] ?? "");
            if ($st !== "") $badgeStyles[] = $st;
            if ($lbl !== "" && $durationText === "") $durationText = cleanText($lbl);
          }
        }

        if (!$videoId || !$title) continue;

        $metaText = implode(" · ", $metaParts);
        $hayFlags = mb_strtolower($durationText . " " . $metaText . " " . implode(" ", $badgeStyles), "UTF-8");

        $isUpcoming = (
          strpos($hayFlags, "em breve") !== false ||
          strpos($hayFlags, "upcoming") !== false ||
          strpos($hayFlags, "programado para") !== false ||
          strpos($hayFlags, "scheduled") !== false
        );

        $isLiveNow = !$isUpcoming && (
          strpos($hayFlags, "live_now") !== false ||
          strpos($hayFlags, "assistindo") !== false ||
          strpos($hayFlags, "watching") !== false ||
          preg_match('/^(ao vivo|live)$/u', mb_strtolower($durationText, "UTF-8")) === 1
        );

        $rssInfo = $rssMap[$videoId] ?? null;
        $date = ($rssInfo && !empty($rssInfo["date"])) ? $rssInfo["date"] : estimateDateFromRelative($metaText);
        $rawDesc = ($rssInfo && !empty($rssInfo["description"]))
          ? $rssInfo["description"]
          : "Transmissão ao vivo do GIBA Podcast no YouTube. Aperte o play para assistir à conversa completa.";

        $parsedStreams[] = [
          "id" => "yt-live-" . $videoId,
          "youtubeId" => $videoId,
          "title" => $title,
          "guest" => inferGuest($title),
          "date" => $date,
          "duration" => $isLiveNow ? "Ao vivo agora" : ($durationText ?: "Ao vivo"),
          "category" => inferCategory($title, $rawDesc),
          "description" => truncateText($rawDesc, 230),
          "type" => "Ao vivo",
          "featured" => false,
          "isLiveNow" => $isLiveNow,
          "isUpcoming" => $isUpcoming,
          "metaLabel" => $metaText,
          "url" => "https://www.youtube.com/watch?v=" . $videoId,
        ];
      }
      break;
    }
  }
}

if (count($parsedStreams) === 0) {
  // Fallback to stale cache if available
  if (is_file($CACHE_FILE)) {
    $stale = @file_get_contents($CACHE_FILE);
    if ($stale) {
      echo $stale;
      exit;
    }
  }
  echo json_encode([
    "ok" => false,
    "error" => "Não foi possível obter os vídeos ao vivo do YouTube no momento.",
    "streams" => [],
    "latestLive" => null,
    "upcomingLive" => null,
  ], JSON_UNESCAPED_UNICODE);
  exit;
}

$liveNowList = array_values(array_filter($parsedStreams, fn($s) => $s["isLiveNow"]));
$completedList = array_values(array_filter($parsedStreams, fn($s) => !$s["isUpcoming"] && !$s["isLiveNow"]));
$upcomingList = array_values(array_filter($parsedStreams, fn($s) => $s["isUpcoming"]));

$playableStreams = array_slice(array_merge($liveNowList, $completedList), 0, 12);
$latestLive = $playableStreams[0] ?? null;
if ($latestLive) {
  $latestLive["featured"] = true;
  $playableStreams[0]["featured"] = true;
}
$upcomingLive = $upcomingList[0] ?? null;

$payload = json_encode([
  "ok" => true,
  "channel" => $CHANNEL_HANDLE,
  "channelId" => $CHANNEL_ID,
  "updatedAt" => gmdate("c"),
  "latestLive" => $latestLive,
  "upcomingLive" => $upcomingLive,
  "streams" => $playableStreams,
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

@file_put_contents($CACHE_FILE, $payload, LOCK_EX);
echo $payload;

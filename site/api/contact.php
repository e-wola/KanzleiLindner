<?php
// Enquiry handler. Needs api/config.php (copy config.sample.php and set 'to' and 'from').
header('Content-Type: application/json; charset=utf-8');
function out($ok, $err = null, $code = 200) { http_response_code($code); echo json_encode(['ok' => $ok, 'error' => $err], JSON_UNESCAPED_UNICODE); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 'Methode nicht erlaubt.', 405);
$cfgFile = __DIR__ . '/config.php';
if (!is_file($cfgFile)) out(false, 'Der Versand ist noch nicht eingerichtet.', 503);
$cfg = require $cfgFile;
if (empty($cfg['to']) || empty($cfg['from'])) out(false, 'Der Versand ist noch nicht eingerichtet.', 503);
if (!empty($_POST['website'])) out(true);
$c = fn($k, $m) => trim(mb_substr(preg_replace('/[\r\n\t]+/', ' ', (string)($_POST[$k] ?? '')), 0, $m));
$an = $c('anliegen', 60); $name = $c('name', 120); $tel = $c('tel', 40); $mail = $c('mail', 160); $rr = $c('rueckruf', 20);
$msg = trim(mb_substr(str_replace("\r", '', (string)($_POST['text'] ?? '')), 0, 800));
if ($an === '' || mb_strlen($name) < 2 || !preg_match('/^[+()\d][\d\s\/()+\-]{5,}$/', $tel) || empty($_POST['consent'])) out(false, 'Bitte alle Pflichtfelder ausfüllen.', 422);
if ($mail !== '' && !filter_var($mail, FILTER_VALIDATE_EMAIL)) out(false, 'E-Mail-Adresse ungültig.', 422);
$f = sys_get_temp_dir() . '/kl_' . md5($_SERVER['REMOTE_ADDR'] ?? ''); if (is_file($f) && time() - filemtime($f) < 20) out(false, 'Bitte einen Moment warten.', 429); touch($f);
$body = "Neue Anfrage über die Website\n\nAnliegen: $an\nName: $name\nTelefon: $tel\nE-Mail: $mail\nRückruf: $rr\n\n$msg\n";
$subject = '=?UTF-8?B?' . base64_encode("Anfrage: $an ($name)") . '?=';
if (!mail($cfg['to'], $subject, $body, "From: {$cfg['from']}\r\nContent-Type: text/plain; charset=UTF-8\r\n")) out(false, 'Der Versand ist fehlgeschlagen.', 500);
out(true);

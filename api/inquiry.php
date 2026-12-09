<?php
declare(strict_types=1);

/**
 * Fodderax Website Inquiry Handler (Hostinger PHP)
 * Receives POST form submissions from fodderax.com and emails sales@fodderax.com.
 */

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['ok' => false, 'error' => 'Method Not Allowed']);
    exit;
}

$acceptHeader = $_SERVER['HTTP_ACCEPT'] ?? '';
$secFetchMode = $_SERVER['HTTP_SEC_FETCH_MODE'] ?? '';
$isBrowserNav = ($secFetchMode === 'navigate') || (stripos($acceptHeader, 'text/html') !== false && stripos($acceptHeader, 'application/json') === false && $secFetchMode !== 'cors');

function respond(bool $ok, string $message, int $status = 200, bool $isBrowserNav = false, string $lang = 'en'): void {
    if ($ok && $isBrowserNav) {
        $redir = ($lang === 'ru') ? '/ru/thank-you/' : (($lang === 'ar') ? '/ar/thank-you/' : '/thank-you/');
        header("Location: {$redir}", true, 303);
        exit;
    }
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

function clean_line(string $value, int $maxLen = 200): string {
    $value = str_replace(["\r", "\n", "\0"], ' ', trim($value));
    return mb_substr($value, 0, $maxLen, 'UTF-8');
}

function clean_text(string $value, int $maxLen = 3000): string {
    $value = str_replace("\0", '', trim($value));
    return mb_substr($value, 0, $maxLen, 'UTF-8');
}

// Honeypot check (bots fill hidden field)
$honeypot = trim((string)($_POST['website_url'] ?? ''));
if ($honeypot !== '') {
    respond(true, 'Inquiry received.', 200, $isBrowserNav);
}

$name        = clean_line((string)($_POST['name'] ?? ''), 120);
$email       = clean_line((string)($_POST['email'] ?? ''), 160);
$contact     = clean_line((string)($_POST['contact'] ?? ''), 160);
$whatsapp    = clean_line((string)($_POST['whatsapp'] ?? $_POST['phone'] ?? ''), 120);
$company     = clean_line((string)($_POST['company'] ?? ''), 160);
$country     = clean_line((string)($_POST['country'] ?? ''), 120);
$product     = clean_line((string)($_POST['product'] ?? ''), 180);
$capacity    = clean_line((string)($_POST['capacity'] ?? ''), 160);
$power       = clean_line((string)($_POST['power'] ?? ''), 120);
$requestType = clean_line((string)($_POST['request_type'] ?? ''), 120);
$source      = clean_line((string)($_POST['source'] ?? 'website'), 80);
$lang        = strtolower(clean_line((string)($_POST['lang'] ?? 'en'), 12));
$message     = clean_text((string)($_POST['message'] ?? ''), 3000);

$primaryContact = $email !== '' ? $email : ($contact !== '' ? $contact : $whatsapp);
if ($name === '' || $primaryContact === '') {
    respond(false, 'Please provide your name and email or WhatsApp contact.', 400, false);
}

$to = 'sales@fodderax.com';
$fromDomain = 'fodderax.com';
$subjectProduct = $product !== '' ? $product : 'General Inquiry';
$subject = sprintf('[Fodderax Web] %s — %s (%s)', $subjectProduct, $name, $country !== '' ? $country : 'Global');

$ip = clean_line((string)($_SERVER['REMOTE_ADDR'] ?? 'unknown'), 64);
$utcTime = gmdate('Y-m-d H:i:s') . ' UTC';

$lines = [
    'New Fodderax Website Inquiry',
    '============================',
    "Time:          {$utcTime}",
    "Language:      " . ($lang !== '' ? strtoupper($lang) : 'EN'),
    "Source:        {$source}",
    "Name:          {$name}",
    "Email:         " . ($email !== '' ? $email : '-'),
    "Contact Field: " . ($contact !== '' ? $contact : '-'),
    "WhatsApp:      " . ($whatsapp !== '' ? $whatsapp : '-'),
    "Company/Farm:  " . ($company !== '' ? $company : '-'),
    "Country/Port:  " . ($country !== '' ? $country : '-'),
    "Product/Topic: " . ($product !== '' ? $product : '-'),
    "Request Type:  " . ($requestType !== '' ? $requestType : '-'),
    "Capacity/Herd: " . ($capacity !== '' ? $capacity : '-'),
    "Power Supply:  " . ($power !== '' ? $power : '-'),
    "IP Address:    {$ip}",
    '',
    'Message:',
    $message !== '' ? $message : '(No additional notes provided)',
];
$body = implode("\r\n", $lines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    "From: Fodderax Website <noreply@{$fromDomain}>",
];

$replyEmail = filter_var($email !== '' ? $email : $contact, FILTER_VALIDATE_EMAIL);
if ($replyEmail !== false) {
    $headers[] = "Reply-To: {$name} <{$replyEmail}>";
}

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$sent = @mail($to, $encodedSubject, $body, implode("\r\n", $headers));

// Best-effort backup log outside public_html if host permits
$logDir = dirname(__DIR__, 2) . '/fodderax-inquiry-logs';
if (is_dir($logDir) && is_writable($logDir)) {
    @file_put_contents($logDir . '/inquiries.log', $body . "\r\n---\r\n", FILE_APPEND | LOCK_EX);
}

if (!$sent) {
    // Still report error cleanly so client/admin notices mail transport issue
    respond(false, 'Mail service unavailable on server. Please contact sales@fodderax.com or WhatsApp +86 175 0399 6333 directly.', 500, false);
}

respond(true, 'Inquiry sent successfully.', 200, $isBrowserNav, $lang);

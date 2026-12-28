<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    echo '{"ok":false,"error":"method_not_allowed"}';
    exit;
}

const THANKS = [
    'en' => '/thank-you/',
    'ar' => '/ar/thank-you/',
    'ru' => '/ru/thank-you/',
    'id' => '/id/thank-you/',
    'vi' => '/vi/thank-you/',
];

// Verbatim subset of src/data/inquiry.json. Keep the standalone PHP endpoint self-contained.
const MESSAGES = [
    'en' => [
        'validation_error' => 'Please enter a valid Email or a WhatsApp / Phone number so we can reply.',
        'fast_submit_retry' => 'Please wait a second and click Send again to confirm your request.',
        'rate_limit_error' => 'Too many submissions from this connection. Please wait a few minutes or contact sales@fodderax.com or WhatsApp +86 175 0399 6333.',
        'unsent_notice' => 'Your message was not sent. Please contact us on WhatsApp at +86 175 0399 6333 or email sales@fodderax.com.',
    ],
    'ar' => [
        'validation_error' => 'يرجى إدخال بريد إلكتروني صحيح أو رقم واتساب / هاتف لنتمكن من الرد عليك.',
        'fast_submit_retry' => 'يرجى الانتظار لحظة ثم الضغط على إرسال مرة أخرى لتأكيد طلبك.',
        'rate_limit_error' => 'تم إرسال عدد كبير من الطلبات مؤقتاً. يرجى الانتظار قليلاً أو التواصل عبر واتساب +86 175 0399 6333 أو البريد sales@fodderax.com.',
        'unsent_notice' => 'لم يتم إرسال طلبك. يرجى التواصل معنا عبر واتساب على الرقم +86 175 0399 6333 أو عبر البريد الإلكتروني sales@fodderax.com.',
    ],
    'ru' => [
        'validation_error' => 'Пожалуйста, укажите корректный Email или номер WhatsApp / телефона для ответа.',
        'fast_submit_retry' => 'Подождите пару секунд и нажмите «Отправить» ещё раз для подтверждения запроса.',
        'rate_limit_error' => 'Слишком много отправок с этого подключения. Подождите несколько минут или напишите на sales@fodderax.com или в WhatsApp +86 175 0399 6333.',
        'unsent_notice' => 'Запрос не отправлен. Свяжитесь с нами в WhatsApp: +86 175 0399 6333 или по почте sales@fodderax.com.',
    ],
    'id' => [
        'validation_error' => 'Mohon isi alamat Email yang valid atau nomor WhatsApp / Telepon agar kami dapat membalas.',
        'fast_submit_retry' => 'Mohon tunggu sebentar lalu klik Kirim sekali lagi untuk mengonfirmasi permintaan Anda.',
        'rate_limit_error' => 'Terlalu banyak pengiriman dari koneksi ini. Mohon tunggu beberapa menit atau hubungi sales@fodderax.com atau WhatsApp +86 175 0399 6333.',
        'unsent_notice' => 'Pesan belum terkirim. Hubungi kami lewat WhatsApp +86 175 0399 6333 atau email sales@fodderax.com.',
    ],
    'vi' => [
        'validation_error' => 'Vui lòng nhập Email hợp lệ hoặc số WhatsApp / Điện thoại để chúng tôi phản hồi.',
        'fast_submit_retry' => 'Vui lòng đợi một giây rồi bấm Gửi lại để xác nhận yêu cầu của bạn.',
        'rate_limit_error' => 'Có quá nhiều lần gửi từ kết nối này. Vui lòng đợi vài phút hoặc liên hệ sales@fodderax.com hoặc WhatsApp +86 175 0399 6333.',
        'unsent_notice' => 'Tin nhắn chưa gửi được. Vui lòng liên hệ WhatsApp +86 175 0399 6333 hoặc email sales@fodderax.com.',
    ],
];

function respond(int $status, string $code = '', array $extra = []): void {
    global $lang;
    $ok = $status === 200;
    $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
    if ($ok && (($_SERVER['HTTP_SEC_FETCH_MODE'] ?? '') === 'navigate'
        || (stripos($accept, 'text/html') !== false && stripos($accept, 'application/json') === false))) {
        header('Location: ' . THANKS[$lang], true, 303);
        exit;
    }
    http_response_code($status);
    $result = ['ok' => $ok];
    if (!$ok) {
        $result['error'] = $code;
        $result['message'] = MESSAGES[$lang][$code];
    }
    echo json_encode($result + $extra, JSON_UNESCAPED_UNICODE);
    exit;
}

function clean_line(string $value, int $max = 200): string {
    return mb_substr(trim(preg_replace('/[\p{Cc}\p{Zl}\p{Zp}]+/u', ' ', $value) ?? ''), 0, $max, 'UTF-8');
}

function page_url(string $input): string {
    $parts = parse_url($input);
    $host = strtolower($parts['host'] ?? '');
    $path = $parts['path'] ?? '/';
    if (!in_array($host, ['www.fodderax.com', 'fodderax.com'], true)
        || !in_array($parts['scheme'] ?? '', ['http', 'https'], true)
        || !preg_match('~^/[a-zA-Z0-9._/-]{0,500}$~D', $path)) return '';
    return 'https://www.fodderax.com' . $path;
}

function log_directory(): string {
    $outside = dirname(__DIR__, 2) . '/fodderax-inquiry-logs';
    $inside = dirname(__DIR__) . '/.fodderax-private';
    foreach ([$outside, $inside] as $dir) {
        if (is_link($dir) || (!is_dir($dir) && !@mkdir($dir, 0700) && !is_dir($dir))
            || !is_writable($dir)) continue;
        if ($dir === $inside) {
            $file = $dir . '/.htaccess';
            $deny = "<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n"
                . "<IfModule !mod_authz_core.c>\nOrder allow,deny\nDeny from all\n</IfModule>\n";
            if (is_link($file) || (@file_get_contents($file) !== $deny
                && @file_put_contents($file, $deny, LOCK_EX) !== strlen($deny))) continue;
        }
        return $dir;
    }
    throw new RuntimeException('No private storage');
}

function append_record(string $file, array $record): void {
    $line = json_encode($record, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE
        | JSON_INVALID_UTF8_SUBSTITUTE | JSON_UNESCAPED_SLASHES) . "\n";
    if (@file_put_contents($file, $line, FILE_APPEND | LOCK_EX) !== strlen($line)) {
        throw new RuntimeException('Incomplete log write');
    }
}

// Serialize the rolling-window read, reservation and replacement. Never trust forwarded headers.
// Only recent timestamps are retained. Pruning on every valid request bounds the file count.
function reserve(string $dir, string $ip): int {
    $file = $dir . '/rate.json';
    $lock = @fopen($file . '.lock', 'c');
    if (!$lock || !flock($lock, LOCK_EX)) throw new RuntimeException('Rate lock');
    try {
        $now = (int)floor(microtime(true) * 1000);
        $state = file_exists($file) ? json_decode((string)@file_get_contents($file), true, 512, JSON_THROW_ON_ERROR) : [];
        foreach ($state as $key => $times) {
            $state[$key] = array_values(array_filter($times, static function ($time) use ($now) {
                return $time > $now - 300000;
            }));
            if (!$state[$key]) unset($state[$key]);
        }
        $key = hash('sha256', $ip);
        if (count($state[$key] ?? []) >= 5) {
            return max(1, (int)ceil(($state[$key][0] + 300000 - $now) / 1000));
        }
        $state[$key][] = $now;
        $json = json_encode($state, JSON_THROW_ON_ERROR);
        if (@file_put_contents($file . '.tmp', $json, LOCK_EX) !== strlen($json)
            || !@rename($file . '.tmp', $file)) throw new RuntimeException('Rate storage');
        return 0;
    } finally {
        flock($lock, LOCK_UN);
        fclose($lock);
    }
}

function encoded_subject(string $value): string {
    // Keep each RFC 2047 encoded-word within 75 bytes and do not split a UTF-8 codepoint.
    $words = [];
    while ($value !== '') {
        $part = mb_strcut($value, 0, 45, 'UTF-8');
        $words[] = '=?UTF-8?B?' . base64_encode($part) . '?=';
        $value = substr($value, strlen($part));
    }
    return implode(' ', $words);
}

$lang = $_POST['page_lang'] ?? 'en';
if (!is_string($lang) || !isset(THANKS[$lang])) $lang = 'en';
$now = (int)floor(microtime(true) * 1000);
$loaded = $_POST['form_loaded_at'] ?? '';
$elapsed = is_string($loaded) && preg_match('/^[1-9][0-9]{12}$/D', $loaded) ? $now - (int)$loaded : null;
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$utc = gmdate('Y-m-d\TH:i:s\Z');
umask(0077);
try {
    $id = bin2hex(random_bytes(12));
    $meta = ['inquiry_id' => $id, 'submitted_utc' => $utc, 'elapsed_ms' => $elapsed, 'page_lang' => $lang];
    $trap = $_POST['website_url'] ?? '';
    if (!is_string($trap) || trim($trap) !== '') {
        append_record(log_directory() . '/quarantine.jsonl', $meta + ['flag' => 'honeypot', 'submission' => $_POST]);
        respond(200);
    }
    foreach (['email', 'whatsapp', 'name', 'message', 'inferred_product', 'page_url'] as $key) {
        if (isset($_POST[$key]) && !is_string($_POST[$key])) respond(422, 'validation_error');
    }
    $address = $_POST['email'] ?? '';
    $phone = $_POST['whatsapp'] ?? '';
    $email = trim($address);
    $whatsapp = trim($phone);
    if (($email === '' && $whatsapp === '') || preg_match('/[\r\n\x00]/', $address . $phone)
        || ($email !== '' && (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254))
        || ($whatsapp !== '' && (mb_strlen($whatsapp, 'UTF-8') > 80
            || !preg_match('/^\+?[\p{Nd} ().\x{a0}-]+$/uD', $whatsapp)
            || preg_match_all('/\p{Nd}/u', $whatsapp) < 6))) {
        respond(422, 'validation_error');
    }
    $dir = log_directory();
    if ($elapsed === null || $elapsed < 2000) {
        append_record($dir . '/quarantine.jsonl', $meta + ['flag' => 'fast_submit', 'submission' => $_POST]);
        respond(422, 'fast_submit_retry', ['server_ms' => $now]);
    }
    $delay = reserve($dir, $ip);
    if ($delay > 0) {
        append_record($dir . '/quarantine.jsonl', $meta + ['flag' => 'rate_limit', 'retry_after' => $delay, 'submission' => $_POST]);
        header('Retry-After: ' . $delay);
        respond(429, 'rate_limit_error');
    }

    $name = clean_line($_POST['name'] ?? '', 120);
    $product = clean_line($_POST['inferred_product'] ?? '', 180);
    $page = page_url($_POST['page_url'] ?? '');
    $message = mb_substr(trim(str_replace("\0", '', $_POST['message'] ?? '')), 0, 3000, 'UTF-8');
    $log = $dir . '/inquiries.jsonl';
    append_record($log, $meta + [
        'name' => $name, 'email' => $email, 'whatsapp' => $whatsapp, 'message' => $message,
        'inferred_product' => $product, 'page_url' => $page, 'form_loaded_at' => $loaded,
    ]);

    $subject = '[Fodderax Inquiry] ' . ($product !== '' ? $product : 'General') . ' — ' . ($email !== '' ? $email : $whatsapp);
    $body = implode("\r\n", [
        'Note: Reply directly to Buyer Email or WhatsApp below (do not reply to no-reply@fodderax.com).',
        '',
        'Buyer Email: ' . ($email !== '' ? $email : '(not provided)'),
        'WhatsApp / Phone: ' . ($whatsapp !== '' ? $whatsapp : '(not provided)'),
        'Buyer Name: ' . ($name !== '' ? $name : '(not provided)'),
        'Language / Page URL: ' . $lang . ' | ' . $page,
        'Product / Model (Page Context): ' . ($product !== '' ? $product : 'General (verify with buyer)'),
        'Inquiry ID: ' . $id,
        'Submitted (UTC): ' . $utc,
        '',
        'Message:',
        $message !== '' ? preg_replace('/\r\n?|\n/', "\r\n", $message) : '(empty)',
    ]);
    $headers = implode("\r\n", [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
        'From: Fodderax Website <no-reply@fodderax.com>',
        'Reply-To: Fodderax Website <no-reply@fodderax.com>',
    ]);
    $sent = false;
    try {
        $sent = @mail('sales@fodderax.com', encoded_subject($subject), $body, $headers);
    } finally {
        append_record($log, ['inquiry_id' => $id, 'mail_accepted' => $sent]);
    }
    if (!$sent) respond(503, 'unsent_notice');
    respond(200);
} catch (Throwable $error) {
    error_log('Fodderax inquiry processing failed: ' . ($id ?? 'unassigned'));
    respond(503, 'unsent_notice');
}

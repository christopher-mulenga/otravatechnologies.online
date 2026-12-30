<?php
declare(strict_types=1);

ini_set('display_errors', '0');
error_reporting(0);

$redirect = static function (string $query): never {
    header('Cache-Control: no-store');
    header('Location: contact.html?' . $query, true, 303);
    exit;
};

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    $redirect('error=method');
}

// Reject cross-site form submissions. Same-origin browsers send Origin or Referer.
$origin = trim((string)($_SERVER['HTTP_ORIGIN'] ?? ''));
$referer = trim((string)($_SERVER['HTTP_REFERER'] ?? ''));
$fetchSite = strtolower(trim((string)($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '')));
if (($origin !== '' && $origin !== 'https://otravatechnologies.online')
    || ($referer !== '' && !str_starts_with($referer, 'https://otravatechnologies.online/'))
    || $fetchSite === 'cross-site') {
    $redirect('error=invalid');
}

// File-based rate limit in the server temporary directory, outside public_html.
$rateFile = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR
    . 'otrava-contact-' . hash('sha256', (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown')) . '.json';
$rateHandle = @fopen($rateFile, 'c+');
if ($rateHandle !== false) {
    if (flock($rateHandle, LOCK_EX)) {
        $raw = stream_get_contents($rateHandle);
        $timestamps = json_decode($raw ?: '[]', true);
        $timestamps = is_array($timestamps) ? array_values(array_filter($timestamps, static fn ($v): bool => is_int($v) && $v > time() - 3600)) : [];
        if (count($timestamps) >= 5) {
            flock($rateHandle, LOCK_UN);
            fclose($rateHandle);
            $redirect('error=rate');
        }
        $timestamps[] = time();
        ftruncate($rateHandle, 0);
        rewind($rateHandle);
        fwrite($rateHandle, json_encode($timestamps, JSON_THROW_ON_ERROR));
        fflush($rateHandle);
        flock($rateHandle, LOCK_UN);
    }
    fclose($rateHandle);
}

// Honeypot field: real visitors should leave this empty.
if (!empty($_POST['website'])) {
    $redirect('sent=1');
}

// Verify Cloudflare Turnstile before accepting the enquiry.
$turnstileToken = trim((string)($_POST['cf-turnstile-response'] ?? ''));
$turnstileSecret = '0x4AAAAAAGFsEHs-X_qaTvg0EGVW_Rzd3Ww';
if ($turnstileToken === '' || !function_exists('curl_init')) {
    $redirect('error=challenge');
}

$turnstileHandle = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
curl_setopt_array($turnstileHandle, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => http_build_query([
        'secret' => $turnstileSecret,
        'response' => $turnstileToken,
        'remoteip' => (string)($_SERVER['REMOTE_ADDR'] ?? ''),
    ]),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 10,
]);
$turnstileResponse = curl_exec($turnstileHandle);
curl_close($turnstileHandle);
$turnstileResult = is_string($turnstileResponse) ? json_decode($turnstileResponse, true) : null;
if (!is_array($turnstileResult) || empty($turnstileResult['success'])) {
    $redirect('error=challenge');
}

$cleanLine = static function (string $value): string {
    return trim(preg_replace('/[\r\n]+/', ' ', $value) ?? '');
};

$name = $cleanLine((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$phone = $cleanLine((string)($_POST['phone'] ?? ''));
$organisation = $cleanLine((string)($_POST['organisation'] ?? ''));
$service = $cleanLine((string)($_POST['service'] ?? ''));
$timeframe = $cleanLine((string)($_POST['timeframe'] ?? ''));
$subject = $cleanLine((string)($_POST['subject'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));
$email = filter_var($email, FILTER_SANITIZE_EMAIL) ?: '';

$allowedServices = [
    'Creative Design & Branding',
    'Web Design & Digital Solutions',
    'IT Support & Technical Services',
    'Networking & Security Systems',
    'ICT Training & Education',
    'Assistive Technology & Accessibility',
    'Data & Document Solutions',
    'Business & IT Consulting',
    'Business Software & Digital Systems',
];

if ($name === '' || $service === '' || !in_array($service, $allowedServices, true)
    || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $redirect('error=invalid');
}

if (mb_strlen($name) > 120 || mb_strlen($email) > 180 || mb_strlen($phone) > 40
    || mb_strlen($organisation) > 160 || mb_strlen($service) > 100
    || mb_strlen($timeframe) > 80 || mb_strlen($subject) > 180
    || mb_strlen($message) > 5000) {
    $redirect('error=length');
}

$subject = $subject !== '' ? $subject : 'New service enquiry';
$recipient = 'otrava.it@gmail.com';
$mailSubject = '[Website enquiry] ' . $service;
$mailBody = "Full Name: {$name}\nEmail: {$email}\nPhone: {$phone}\nOrganisation or Business: {$organisation}\nService Required: {$service}\nExpected Timeframe: {$timeframe}\nSubject: {$subject}\n\nProject Details and Additional Requirements:\n{$message}\n";
$headers = [
    'From: Website Enquiry Form <contact-form@otravatechnologies.online>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
];

$sent = mail($recipient, $mailSubject, $mailBody, implode("\r\n", $headers));
$redirect($sent ? 'sent=1' : 'error=send');

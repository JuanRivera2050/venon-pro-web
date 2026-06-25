<?php
/**
 * Endpoint de contacto VENON PRO — compatible con Hostinger (PHP + mail()).
 *
 * Ubicación tras export estático: out/api/contacto.php
 * (copiado desde public/api/contacto.php)
 *
 * NOTA: Para mejorar entregabilidad, reemplazar mail() por PHPMailer + SMTP
 * configurado en el panel de Hostinger (sin credenciales en este archivo).
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const SALES_EMAIL = 'ventas@venon.pro';
const FROM_EMAIL = 'ventas@venon.pro';
const FROM_NAME = 'VENON PRO';
const MIN_SUBMIT_MS = 3000;

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, false, 'Método no permitido.');
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);

if (!is_array($data)) {
    respond(400, false, 'Solicitud inválida.');
}

// Honeypot — respuesta silenciosa para bots
if (!empty($data['website'])) {
    respond(200, true, 'Solicitud enviada correctamente.');
}

// Anti-envío instantáneo
$startedAt = isset($data['startedAt']) ? (int) $data['startedAt'] : 0;
if ($startedAt > 0) {
    $elapsed = (int) round(microtime(true) * 1000) - $startedAt;
    if ($elapsed < MIN_SUBMIT_MS) {
        respond(429, false, 'Envío demasiado rápido. Espera un momento e intenta de nuevo.');
    }
}

$name = clean($data['name'] ?? '', 120);
$company = clean($data['company'] ?? '', 150);
$country = clean($data['country'] ?? '', 80);
$city = clean($data['city'] ?? '', 80);
$email = clean($data['email'] ?? '', 254);
$whatsapp = clean($data['whatsapp'] ?? '', 30);
$material = clean($data['material'] ?? '', 20);
$companyType = clean($data['companyType'] ?? '', 40);
$reason = clean($data['reason'] ?? '', 40);
$message = clean($data['message'] ?? '', 2000);
$privacyAccepted = !empty($data['privacyAccepted']);

$allowedMaterial = ['pvc', 'aluminio', 'ambos'];
$allowedCompanyType = ['taller', 'crecimiento', 'consolidado'];
$allowedReason = ['demo', 'planes', 'prueba', 'evaluar', 'otra'];

if ($name === '') respond(400, false, 'El nombre es obligatorio.');
if ($company === '') respond(400, false, 'La empresa es obligatoria.');
if ($country === '') respond(400, false, 'El país es obligatorio.');
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, false, 'Ingresa un correo válido.');
}
if ($whatsapp === '') respond(400, false, 'El WhatsApp es obligatorio.');
if (!in_array($material, $allowedMaterial, true)) respond(400, false, 'Material inválido.');
if (!in_array($companyType, $allowedCompanyType, true)) respond(400, false, 'Tipo de empresa inválido.');
if (!in_array($reason, $allowedReason, true)) respond(400, false, 'Motivo inválido.');
if (!$privacyAccepted) respond(400, false, 'Debes aceptar el uso de tus datos.');

$materialLabel = labelMaterial($material);
$companyLabel = labelCompanyType($companyType);
$reasonLabel = labelReason($reason);

$subject = '[VENON.PRO] Nueva solicitud — ' . $company;

$bodyLines = [
    'Nueva solicitud de contacto — VENON PRO',
    str_repeat('=', 40),
    '',
    'Nombre: ' . $name,
    'Empresa: ' . $company,
    'País: ' . $country,
];

if ($city !== '') {
    $bodyLines[] = 'Ciudad: ' . $city;
}

$bodyLines = array_merge($bodyLines, [
    'Correo: ' . $email,
    'WhatsApp: ' . $whatsapp,
    'Material: ' . $materialLabel,
    'Tipo de empresa: ' . $companyLabel,
    'Motivo: ' . $reasonLabel,
]);

if ($message !== '') {
    $bodyLines[] = '';
    $bodyLines[] = 'Mensaje:';
    $bodyLines[] = $message;
}

$bodyLines[] = '';
$bodyLines[] = str_repeat('-', 40);
$bodyLines[] = 'Control anti-spam (no responder a este bloque):';
$bodyLines[] = 'Fecha: ' . gmdate('Y-m-d H:i:s') . ' UTC';
$bodyLines[] = 'IP: ' . clientIp();
$bodyLines[] = 'User-Agent: ' . clean($_SERVER['HTTP_USER_AGENT'] ?? 'desconocido', 500);

$body = implode("\r\n", $bodyLines);

$replyTo = sanitizeEmailHeader($email);
$fromHeader = sanitizeEmailHeader(FROM_NAME) . ' <' . FROM_EMAIL . '>';

$headers = [
    'From: ' . $fromHeader,
    'Reply-To: ' . $replyTo,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: VENON-PRO-Contact',
];

$subjectSafe = sanitizeEmailHeader($subject);

$sent = @mail(SALES_EMAIL, $subjectSafe, $body, implode("\r\n", $headers));

if (!$sent) {
    error_log('[contacto.php] mail() failed for company: ' . $company);
    respond(500, false, 'No pudimos enviar tu solicitud. Intenta por WhatsApp o escríbenos directamente.');
}

respond(200, true, 'Solicitud enviada correctamente.');

// --- Helpers ---

function respond(int $code, bool $ok, string $message): void
{
    http_response_code($code);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

function clean(string $value, int $max): string
{
    $value = str_replace(["\r", "\n", "\0"], '', trim($value));
    if (mb_strlen($value) > $max) {
        $value = mb_substr($value, 0, $max);
    }
    return $value;
}

function sanitizeEmailHeader(string $value): string
{
    return str_replace(["\r", "\n"], '', $value);
}

function clientIp(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'desconocida';
    return clean($ip, 45);
}

function labelMaterial(string $value): string
{
    return match ($value) {
        'pvc' => 'PVC',
        'aluminio' => 'Aluminio',
        'ambos' => 'Ambos',
        default => $value,
    };
}

function labelCompanyType(string $value): string
{
    return match ($value) {
        'taller' => 'Taller pequeño',
        'crecimiento' => 'Empresa en crecimiento',
        'consolidado' => 'Fabricante consolidado',
        default => $value,
    };
}

function labelReason(string $value): string
{
    return match ($value) {
        'demo' => 'Quiero una demostración',
        'planes' => 'Quiero conocer los planes',
        'prueba' => 'Quiero solicitar la prueba',
        'evaluar' => 'Quiero evaluar VENON PRO',
        'otra' => 'Otra consulta',
        default => $value,
    };
}

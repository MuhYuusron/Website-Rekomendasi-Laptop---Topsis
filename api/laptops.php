<?php
/**
 * laptops.php — REST API CRUD
 *
 * GET    /api/laptops.php          → semua laptop
 * GET    /api/laptops.php?id=5     → satu laptop
 * POST   /api/laptops.php          → tambah laptop (body JSON)
 * PUT    /api/laptops.php?id=5     → update laptop (body JSON)
 * DELETE /api/laptops.php?id=5     → hapus laptop
 */

require_once __DIR__ . '/config.php';

corsHeaders();

// Handle preflight OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];
$id     = isset($_GET['id']) ? (int) $_GET['id'] : null;
$db     = getDB();

match ($method) {
    'GET'    => handleGet($db, $id),
    'POST'   => handlePost($db),
    'PUT'    => handlePut($db, $id),
    'DELETE' => handleDelete($db, $id),
    default  => jsonResponse(['error' => 'Method tidak didukung.'], 405),
};

/* ── GET ───────────────────────────────────────────── */
function handleGet(PDO $db, ?int $id): never {
    if ($id) {
        $stmt = $db->prepare('SELECT * FROM laptops WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        if (!$row) jsonResponse(['error' => 'Laptop tidak ditemukan.'], 404);
        jsonResponse(decodeRow($row));
    }

    // Filter opsional: ?merek=ASUS&kategori=gaming&max_harga=15
    $where  = [];
    $params = [];

    if (!empty($_GET['merek'])) {
        $where[]  = 'merek = ?';
        $params[] = $_GET['merek'];
    }
    if (!empty($_GET['max_harga'])) {
        $where[]  = 'harga <= ?';
        $params[] = (float) $_GET['max_harga'];
    }

    $sql = 'SELECT * FROM laptops';
    if ($where) $sql .= ' WHERE ' . implode(' AND ', $where);
    $sql .= ' ORDER BY id ASC';

    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    // Filter kategori (JSON kolom) di PHP — lebih portabel dari JSON_CONTAINS
    if (!empty($_GET['kategori'])) {
        $kat  = $_GET['kategori'];
        $rows = array_values(array_filter($rows, function ($r) use ($kat) {
            $kats = json_decode($r['kategori'], true) ?? [];
            return in_array($kat, $kats, true);
        }));
    }

    jsonResponse(array_map('decodeRow', $rows));
}

/* ── POST ──────────────────────────────────────────── */
function handlePost(PDO $db): never {
    $data = requestBody();
    $err  = validatePayload($data);
    if ($err) jsonResponse(['error' => $err], 422);

    $stmt = $db->prepare('
        INSERT INTO laptops
            (nama, merek, harga, ram, storage, prosesor_ghz, prosesor_nama,
             berat, baterai, layar, gpu, kategori, img, deskripsi)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    ');
    $stmt->execute([
        $data['nama'],
        $data['merek'],
        (float)  $data['harga'],
        (int)    $data['ram'],
        (int)    $data['storage'],
        (float)  $data['prosesor_ghz'],
        $data['prosesor_nama'] ?? null,
        (float)  $data['berat'],
        (float)  $data['baterai'],
        (float)  ($data['layar'] ?? 15.6),
        $data['gpu']       ?? null,
        json_encode($data['kategori']),
        $data['img']       ?? null,
        $data['deskripsi'] ?? null,
    ]);

    $newId = (int) $db->lastInsertId();
    $stmt2 = $db->prepare('SELECT * FROM laptops WHERE id = ?');
    $stmt2->execute([$newId]);
    jsonResponse(decodeRow($stmt2->fetch()), 201);
}

/* ── PUT ───────────────────────────────────────────── */
function handlePut(PDO $db, ?int $id): never {
    if (!$id) jsonResponse(['error' => 'Parameter id wajib ada.'], 400);

    $data = requestBody();
    $err  = validatePayload($data);
    if ($err) jsonResponse(['error' => $err], 422);

    $stmt = $db->prepare('
        UPDATE laptops SET
            nama          = ?,
            merek         = ?,
            harga         = ?,
            ram           = ?,
            storage       = ?,
            prosesor_ghz  = ?,
            prosesor_nama = ?,
            berat         = ?,
            baterai       = ?,
            layar         = ?,
            gpu           = ?,
            kategori      = ?,
            img           = ?,
            deskripsi     = ?
        WHERE id = ?
    ');
    $stmt->execute([
        $data['nama'],
        $data['merek'],
        (float)  $data['harga'],
        (int)    $data['ram'],
        (int)    $data['storage'],
        (float)  $data['prosesor_ghz'],
        $data['prosesor_nama'] ?? null,
        (float)  $data['berat'],
        (float)  $data['baterai'],
        (float)  ($data['layar'] ?? 15.6),
        $data['gpu']       ?? null,
        json_encode($data['kategori']),
        $data['img']       ?? null,
        $data['deskripsi'] ?? null,
        $id,
    ]);

    if ($stmt->rowCount() === 0) jsonResponse(['error' => 'Laptop tidak ditemukan.'], 404);

    $stmt2 = $db->prepare('SELECT * FROM laptops WHERE id = ?');
    $stmt2->execute([$id]);
    jsonResponse(decodeRow($stmt2->fetch()));
}

/* ── DELETE ────────────────────────────────────────── */
function handleDelete(PDO $db, ?int $id): never {
    if (!$id) jsonResponse(['error' => 'Parameter id wajib ada.'], 400);

    $stmt = $db->prepare('DELETE FROM laptops WHERE id = ?');
    $stmt->execute([$id]);

    if ($stmt->rowCount() === 0) jsonResponse(['error' => 'Laptop tidak ditemukan.'], 404);
    jsonResponse(['message' => 'Laptop berhasil dihapus.', 'id' => $id]);
}

/* ── Helpers ───────────────────────────────────────── */
function decodeRow(array $row): array {
    // Decode kolom JSON kategori → PHP array
    $row['id']       = (int)   $row['id'];
    $row['harga']    = (float) $row['harga'];
    $row['ram']      = (int)   $row['ram'];
    $row['storage']  = (int)   $row['storage'];
    $row['prosesor_ghz'] = (float) $row['prosesor_ghz'];
    $row['berat']    = (float) $row['berat'];
    $row['baterai']  = (float) $row['baterai'];
    $row['layar']    = (float) ($row['layar'] ?? 15.6);
    $row['kategori'] = json_decode($row['kategori'], true) ?? [];
    return $row;
}

function validatePayload(array $d): ?string {
    if (empty($d['nama'])  || strlen(trim($d['nama'])) < 2)
        return 'Nama laptop wajib diisi (minimal 2 karakter).';
    if (empty($d['merek']))
        return 'Merek wajib diisi.';
    if (!isset($d['harga']) || (float) $d['harga'] <= 0)
        return 'Harga harus lebih dari 0.';
    if (!isset($d['ram']) || (int) $d['ram'] <= 0)
        return 'RAM harus lebih dari 0.';
    if (!isset($d['storage']) || (int) $d['storage'] <= 0)
        return 'Storage harus lebih dari 0.';
    if (!isset($d['prosesor_ghz']) || (float) $d['prosesor_ghz'] <= 0)
        return 'Kecepatan prosesor harus lebih dari 0.';
    if (!isset($d['berat']) || (float) $d['berat'] <= 0)
        return 'Berat harus lebih dari 0.';
    if (!isset($d['baterai']) || (float) $d['baterai'] <= 0)
        return 'Baterai harus lebih dari 0.';
    if (empty($d['kategori']) || !is_array($d['kategori']))
        return 'Kategori wajib diisi (minimal satu).';
    return null;
}

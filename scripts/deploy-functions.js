/**
 * Layananku — Edge Function Deployer
 *
 * Jalankan dari root project:
 *   npm run deploy:functions
 *
 * Prasyarat:
 *   - Supabase CLI terinstall (npm install -g supabase)
 *   - SUPABASE_ACCESS_TOKEN diisi di frontend/.env
 */

const { execSync, spawnSync } = require('child_process')
const path = require('path')
const fs = require('fs')

// ── Load .env ─────────────────────────────────────────────────────
function loadEnv (filePath) {
  if (!fs.existsSync(filePath)) return {}
  const lines = fs.readFileSync(filePath, 'utf8').split('\n')
  const env = {}
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const idx = trimmed.indexOf('=')
    if (idx < 0) continue
    env[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim()
  }
  return env
}

const envPath = path.resolve(__dirname, '../frontend/.env')
const env = loadEnv(envPath)

const ACCESS_TOKEN = env.SUPABASE_ACCESS_TOKEN
const PROJECT_REF  = env.SUPABASE_PROJECT_REF || extractProjectRef(env.VUE_APP_SUPABASE_URL || '')
const FUNCTIONS_DIR = path.resolve(__dirname, '../backend/supabase/functions')

function extractProjectRef (url) {
  const match = url.match(/https:\/\/([^.]+)\.supabase\.co/)
  return match ? match[1] : ''
}

// ── Validasi ──────────────────────────────────────────────────────
console.log('╔══════════════════════════════════════╗')
console.log('║   Layananku — Deploy Edge Functions   ║')
console.log('╚══════════════════════════════════════╝\n')

if (!ACCESS_TOKEN) {
  console.error('  ✗ SUPABASE_ACCESS_TOKEN belum diisi di frontend/.env')
  console.error('    Minta token ke Alfarobby, lalu tambahkan:')
  console.error('    SUPABASE_ACCESS_TOKEN=your-token\n')
  process.exit(1)
}

if (!PROJECT_REF) {
  console.error('  ✗ Tidak dapat menentukan project ref.')
  console.error('    Pastikan VUE_APP_SUPABASE_URL sudah diisi di frontend/.env\n')
  process.exit(1)
}

console.log(`  Project : ${PROJECT_REF}`)
console.log(`  Dir     : ${FUNCTIONS_DIR}\n`)

// ── Cek Supabase CLI ──────────────────────────────────────────────
function checkCLI () {
  try {
    const result = execSync('supabase --version', { stdio: 'pipe' }).toString().trim()
    console.log(`  ✓ Supabase CLI ditemukan: ${result}`)
    return true
  } catch {
    return false
  }
}

if (!checkCLI()) {
  console.log('  ℹ Supabase CLI belum terinstall. Menginstall...')
  const install = spawnSync('npm', ['install', '-g', 'supabase'], { stdio: 'inherit' })
  if (install.status !== 0) {
    console.error('  ✗ Gagal menginstall Supabase CLI.')
    console.error('    Coba manual: npm install -g supabase\n')
    process.exit(1)
  }
  if (!checkCLI()) {
    console.error('  ✗ Supabase CLI tidak ditemukan setelah install.')
    process.exit(1)
  }
}

// ── Ambil daftar fungsi ───────────────────────────────────────────
const functions = fs.readdirSync(FUNCTIONS_DIR)
  .filter(name => {
    if (name.startsWith('_')) return false // skip _shared
    const indexPath = path.join(FUNCTIONS_DIR, name, 'index.ts')
    return fs.existsSync(indexPath)
  })

if (!functions.length) {
  console.error('  ✗ Tidak ada fungsi ditemukan di:', FUNCTIONS_DIR)
  process.exit(1)
}

console.log(`  Fungsi yang akan di-deploy (${functions.length}):`)
functions.forEach(f => console.log(`    - ${f}`))
console.log()

// ── Deploy ────────────────────────────────────────────────────────
const deployEnv = {
  ...process.env,
  SUPABASE_ACCESS_TOKEN: ACCESS_TOKEN,
}

let failed = 0

for (const fnName of functions) {
  process.stdout.write(`  → Deploy ${fnName} … `)

  const result = spawnSync(
    'supabase',
    ['functions', 'deploy', fnName, `--remote=${PROJECT_REF}`, '--no-verify-jwt', '--yes'],
    {
      env: deployEnv,
      cwd: path.resolve(__dirname, '../backend'),
      stdio: 'pipe',
    }
  )

  if (result.status === 0) {
    console.log('✓')
  } else {
    console.log('✗')
    const errMsg = (result.stderr?.toString() || '') + (result.stdout?.toString() || '')
    console.error(`    ${errMsg.trim().split('\n').slice(0, 3).join('\n    ')}`)
    failed++
  }
}

// ── Hasil ─────────────────────────────────────────────────────────
console.log()
if (failed === 0) {
  console.log('╔══════════════════════════════════════╗')
  console.log('║   Semua fungsi berhasil di-deploy! ✓  ║')
  console.log('╚══════════════════════════════════════╝')
  console.log(`\n  Live di: https://${PROJECT_REF}.supabase.co/functions/v1/`)
} else {
  console.log(`  ✗ ${failed} fungsi gagal di-deploy. Cek error di atas.`)
  process.exit(1)
}

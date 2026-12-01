// Publica el sitio construido en la rama gh-pages (GitHub Pages).
// Uso: npm run deploy
// Resultado: https://gonzalgarci10.github.io/portfolio/
import { execSync } from 'node:child_process'
import { cpSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const run = (cmd) => execSync(cmd, { stdio: 'inherit' })

run('npm run build')

const dir = join(tmpdir(), `portfolio-ghpages-${Date.now()}`)
try {
  cpSync('dist', dir, { recursive: true })
  run(`git -C ${JSON.stringify(dir)} init -b gh-pages`)
  run(`git -C ${JSON.stringify(dir)} add -A`)
  run(
    `git -C ${JSON.stringify(dir)} commit -m "chore: deploy to GitHub Pages (${new Date().toISOString()})"`,
  )
  run(`git -C ${JSON.stringify(dir)} remote add origin https://github.com/GonzaloGarcia10/portfolio.git`)
  run(`git -C ${JSON.stringify(dir)} push -f origin gh-pages`)
  console.log('✅ Publicado en https://gonzalgarci10.github.io/portfolio/')
} finally {
  rmSync(dir, { recursive: true, force: true })
}

import { spawn } from 'node:child_process'

const isWindows = process.platform === 'win32'
const npmCommand = isWindows ? 'npm.cmd' : 'npm'
const pythonCommand = isWindows ? 'python' : 'python3'

const processes = [
  spawn(pythonCommand, ['app.py'], { stdio: 'inherit', shell: isWindows }),
  spawn(npmCommand, ['run', 'dev'], { stdio: 'inherit', shell: isWindows }),
]

let shuttingDown = false

function shutdown(code = 0) {
  if (shuttingDown) return
  shuttingDown = true

  for (const child of processes) {
    if (!child.killed) child.kill()
  }

  process.exit(code)
}

for (const child of processes) {
  child.on('exit', (code) => {
    if (!shuttingDown && code && code !== 0) shutdown(code)
  })
}

process.on('SIGINT', () => shutdown())
process.on('SIGTERM', () => shutdown())

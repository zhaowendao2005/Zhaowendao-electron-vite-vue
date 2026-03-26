import { spawn } from 'node:child_process'

const [, , logLevel, ...commandParts] = process.argv

if (!logLevel || commandParts.length === 0) {
  console.error('用法: node scripts/run-with-log-level.mjs <log-level> <command...>')
  process.exit(1)
}

const env = {
  ...process.env,
  APP_LOG_LEVEL: logLevel,
}

const commandText = commandParts.join(' ')

const child =
  process.platform === 'win32'
    ? spawn(
        'cmd.exe',
        ['/d', '/s', '/c', `chcp 65001>nul && set APP_LOG_LEVEL=${logLevel}&& ${commandText}`],
        {
          stdio: 'inherit',
          env,
        },
      )
    : spawn(commandParts[0], commandParts.slice(1), {
        stdio: 'inherit',
        env,
        shell: false,
      })

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal)
    return
  }

  process.exit(code ?? 0)
})

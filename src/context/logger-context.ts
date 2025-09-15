import chalk from 'chalk'
import { createLogger, format, Logger, transports } from 'winston'

export class LoggerContext {
  private readonly logger: Logger

  constructor() {
    this.logger = createLogger({
      format: format.combine(
        format.timestamp({ format: 'DD/MM/YYYY HH:mm:ss ' }),
        format.printf(({ level, message, timestamp, moduleName, ...meta }) => {
          const moduleLog = moduleName ? `[${chalk.green(moduleName)}] ` : ''
          return `\n${chalk.gray(timestamp)}${moduleLog}${this.colorize(level)}${message}\n${
            Object.keys(meta).length > 0 ? JSON.stringify(meta) : ''
          }`
        })
      ),
      transports: [new transports.Console()]
    })
  }

  private colorize(level: string): string {
    switch (level) {
      case 'info':
        return chalk.blue(`[INFO] `)
      case 'warn':
        return chalk.yellow(`[WARN] `)
      case 'error':
        return chalk.red(`[ERROR] `)
      case 'debug':
        return chalk.magenta(`[DEBUG]`)
      default:
        return chalk.white(`[${level.toUpperCase()}]`)
    }
  }

  info(message: string, meta?: object) {
    this.logger.log('info', message, meta || {})
  }

  warn(message: string, meta?: object) {
    this.logger.log('warn', message, meta || {})
  }

  error(message: string, meta?: object) {
    this.logger.log('error', message, meta || {})
  }

  debug(message: string, meta?: object) {
    this.logger.log('debug', message, meta || {})
  }
}

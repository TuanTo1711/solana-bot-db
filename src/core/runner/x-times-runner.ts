import { inject, injectable } from 'inversify'
import { BehaviorSubject, interval, startWith, take, takeUntil } from 'rxjs'

import { LoggerContext } from '~/context'
import { IRunner, RunnerStatus } from '~/types'
import { BaseRunner } from './base-runner'

@injectable()
export class XTimesRunner extends BaseRunner implements IRunner {
  name: string
  status: BehaviorSubject<RunnerStatus>

  config = {
    delayInSecond: 3,
    times: 5
  }

  constructor(@inject(LoggerContext) readonly logger: LoggerContext) {
    super(logger)
    this.name = 'Chạy với số lần nhất định'
    this.status = new BehaviorSubject<RunnerStatus>(RunnerStatus.IDLE)
  }

  async configure(): Promise<void> {
    const controller = new AbortController()
    const inquirer = await import('inquirer')
    try {
      this.config = await inquirer.default
        .prompt<typeof this.config>([
          {
            type: 'number',
            name: 'times',
            message: 'Nhập số lần chạy: ',
            required: true,
            default: this.config.times
          },
          {
            type: 'number',
            name: 'delayInSecond',
            message: 'Nhập thời gian chờ giữa các lần chạy: ',
            required: true,
            default: this.config.delayInSecond
          }
        ])
        .catch((error) => {
          controller.abort()
          this.logger.error('Lỗi khi ngắt nhập liệu: ', { error })
          return { times: -1, delayInSecond: -1 }
        })
    } catch (error) {
      this.logger.error('Lỗi ngoài dự kiến: ', { error })
    }
  }

  async start(call: () => Promise<void>): Promise<void> {
    const { delayInSecond, times } = this.config
    if (delayInSecond < 0 || times < 0) {
      this.logger.warn('Cấu hình không hợp lệ')
      return
    }

    await super.start(async () => {
      interval(delayInSecond * 1000)
        .pipe(startWith(0), take(times), takeUntil(this.stop$))
        .subscribe(() => call())
    })
  }
}

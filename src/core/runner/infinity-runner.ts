import { inject, injectable } from 'inversify'
import { BehaviorSubject, interval, startWith, Subject, takeUntil } from 'rxjs'

import { LoggerContext } from '~/context'
import { IRunner, RunnerStatus } from '~/types'
import { BaseRunner } from './base-runner'

@injectable()
export class InfinityRunner extends BaseRunner implements IRunner {
  name: string
  status: BehaviorSubject<RunnerStatus>
  stop$: Subject<void>

  private delayInSecond: number = 3

  constructor(@inject(LoggerContext) readonly logger: LoggerContext) {
    super(logger)
    this.name = 'Chạy vô hạn'
    this.status = new BehaviorSubject<RunnerStatus>(RunnerStatus.IDLE)
    this.stop$ = new Subject()
  }

  async configure(): Promise<void> {
    const abortController = new AbortController()
    const prompts = await import('@inquirer/prompts')
    try {
      const propmt = prompts.number(
        {
          message: 'Nhập thời gian chờ giữa các lần chạy: ',
          required: true,
          default: this.delayInSecond
        },
        { signal: abortController.signal }
      )

      this.delayInSecond = await propmt
    } catch (error) {
      this.logger.error('Lỗi ngoài dự kiến: ', { error })
    }
  }

  async start(call: () => Promise<void>): Promise<void> {
    if (this.delayInSecond < 0) {
      this.logger.warn('Thời gian chờ không hợp lệ')
      return
    }

    await super.start(async () => {
      interval(this.delayInSecond * 1000)
        .pipe(startWith(0), takeUntil(this.stop$))
        .subscribe(() => call())
    })
  }
}

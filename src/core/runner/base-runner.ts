import { BehaviorSubject, Subject } from 'rxjs'

import { LoggerContext } from '~/context'
import { IRunner, RunnerStatus } from '~/types'

type Behavior = 'stop' | 'back'

export abstract class BaseRunner implements IRunner {
  abstract name: string
  abstract status: BehaviorSubject<RunnerStatus>
  abstract configure(): Promise<void>

  protected readonly stop$: Subject<void>

  constructor(readonly logger: LoggerContext) {
    this.stop$ = new Subject()
  }

  async start(call: () => Promise<void>): Promise<void> {
    const prompts = await import('@inquirer/prompts')
    const controller = new AbortController()
    const confirmed = await prompts.confirm({
      message: 'Xác nhận chạy lệnh này?: ',
      default: true
    })

    if (!confirmed) {
      this.logger.info('Đã hủy chạy lệnh!')
      return
    }

    try {
      await call()
      const choice = await prompts.select<Behavior>(
        {
          message: 'Chọn thao tác: ',
          choices: [
            {
              name: 'Dừng chạy?',
              value: 'stop'
            },
            {
              name: 'Chạy lệnh khác',
              value: 'back'
            }
          ]
        },
        { signal: controller.signal }
      )

      if (choice === 'back') {
        return
      }

      await this.stop()
    } catch (error) {
      this.logger.error('Lỗi ngoài dự kiến: ', { error })
    }
  }

  async stop(): Promise<void> {
    this.stop$.next()
    this.status.next(RunnerStatus.STOPPED)
  }
}

import BN from 'bn.js'
import { inject, injectable } from 'inversify'

import { container } from '~/container'
import { AppContext } from '~/context'
import { ICommand, IConfig } from '~/types'
import { PoolCheckerService } from '../service/pool-checker-service'

type PoolCheckerConfig = {
  targetPool: BN
  mustBoost: boolean
  hasImage: boolean
  expiredTime: number
  amount: number
  profitAutoSell: number
  jitoTip: number
}

@injectable('Singleton')
export class PoolCheckerCommand implements ICommand {
  config: IConfig

  constructor(
    @inject(AppContext) readonly context: AppContext,
    @inject(PoolCheckerService) readonly service: PoolCheckerService
  ) {
    this.config = {}
  }

  async initialize(): Promise<void> {
    const prompts = await import('@inquirer/prompts')
    const controller = new AbortController()

    const cancel = async () => controller.abort()

    try {
      const choice = await prompts.select<() => Promise<void>>(
        {
          message: 'Chọn thao tác: ',
          choices: [
            {
              name: 'Cấu hình và chạy lệnh',
              value: this.configure.bind(this)
            },
            {
              name: 'Quản lý cấu hình',
              value: this.service.show.bind(this.service)
            },
            new prompts.Separator('-'.repeat(20)),
            {
              name: 'Chọn lệnh khác',
              value: cancel
            }
          ]
        },
        { signal: controller.signal }
      )

      await choice()

      if (controller.signal.aborted) {
        return
      }

      await this.initialize()
    } catch (error) {
      this.context.logger.error('Lỗi không xác định', { error })
    }
  }

  async configure(): Promise<void> {
    const inquirer = await import('inquirer')

    try {
      const prompt = inquirer.default.prompt<PoolCheckerConfig>([
        {
          type: 'input',
          name: 'targetPool',
          message: 'Nhập: '
        }
      ])

      const escListener = (_, key) => {
        if (key.name === 'escape') {
          prompt.ui.close()
          process.stdin.removeListener('keypress', escListener)
        }
      }
      process.stdin.on('keypress', escListener)

      this.config = await prompt

      console.log(this.config)
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortPromptError') {
        this.context.logger.error('Lỗi khi ngắt nhập lệnh', { error })
        return
      }
      this.context.logger.error('Lỗi không xác định', { error })
    }
  }

  async execute(): Promise<void> {
    this.context.logger.info('execute')
  }

  canExecute(): boolean {
    return true
  }
}

container.bind<ICommand>('PoolCheckerCommand').to(PoolCheckerCommand)

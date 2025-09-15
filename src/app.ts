import { Separator } from '@inquirer/prompts'
import { container } from './container'
import { CommandLoader } from './core/command'
import { ICommand } from './types'
import(`~/modules/pumpswap/commands`)

export class Application {
  modules?: typeof import('~/modules')
  choices?: (
    | import('@inquirer/prompts').Separator
    | {
        name: string
        value: () => ICommand | 'exit'
      }
  )[]

  constructor() {}

  async run() {
    if (!this.modules) {
      await this.loadModules()
    }

    if (!this.choices) {
      await this.loadChoices()
    }

    const prompts = await import('@inquirer/prompts')
    const choice = await prompts.select<() => ICommand | 'exit'>({
      message: 'Chọn lệnh muốn chạy: ',
      choices: [...this.choices!, new prompts.Separator('-'.repeat(20)), { name: 'Thoát', value: () => 'exit' }]
    })

    const command = choice()

    if (command === 'exit') {
      process.exit(0)
    }

    await CommandLoader.load(command)

    await this.run()
  }

  async loadModules() {
    this.modules = await import('~/modules')
  }

  async loadChoices() {
    this.choices = Object.values(this.modules!).flatMap(({ name, commands }) => [
      new Separator(name),
      ...commands.map(({ name, instance }) => ({
        name,
        value: () => container.get<ICommand>(instance)
      }))
    ])
  }
}

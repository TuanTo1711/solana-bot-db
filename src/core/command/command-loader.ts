import { ICommand, IRunner } from '~/types'

export class CommandLoader {
  constructor() {}

  static async load(command: ICommand) {
    const prompts = await import('@inquirer/prompts')

    await command.initialize()

    if (command.canExecute()) {
    }
  }
}

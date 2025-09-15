import { ICommand, IRunner } from '~/types'

type CommandStored = {
  command: ICommand
  runner: IRunner
}

export class CommandManager {
  private store = new Map<string, CommandStored>()

  register(key: string, command: ICommand, runner: IRunner) {
    if (!this.store.has(key)) {
      this.store.set(key, { command, runner })
    }
  }

  asList<T>() {
    return Object.values(this.store.values()).map((v) => v) as T[]
  }
}

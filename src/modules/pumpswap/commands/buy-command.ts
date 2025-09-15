import { ICommand, IConfig } from '~/types'

export class Buy implements ICommand {
  config: IConfig = {}
  initialize(): Promise<void> {
    throw new Error('Method not implemented.')
  }
  execute(): Promise<void> {
    throw new Error('Method not implemented.')
  }
  canExecute(): boolean {
    throw new Error('Method not implemented.')
  }
}

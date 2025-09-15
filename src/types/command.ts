export type IConfig = Record<string | symbol, object | unknown | any>
export type NamedConfig<C extends IConfig = IConfig> = { name: string; config: C }

export interface ICommand {
  config: IConfig
  initialize(): Promise<void>
  execute(): Promise<void>
  canExecute(): boolean
}

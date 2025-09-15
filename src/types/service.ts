import { NamedConfig } from './command'

export interface IService {
  action(): Promise<void>
  read(): Promise<void>
  write(): Promise<void>
  edit(): Promise<void>
  delete(): Promise<void>
}

export interface IConfigService extends IService {
  configs: NamedConfig[]
}

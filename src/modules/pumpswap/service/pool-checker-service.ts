import { injectable } from 'inversify'

@injectable('Singleton')
export class PoolCheckerService {
  async show() {
    const prompts = await import('@inquirer/prompts')
  }
}

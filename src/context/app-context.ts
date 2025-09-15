import { inject, injectable } from 'inversify'
import { LoggerContext, RpcContext, WalletContext } from './'

@injectable('Singleton')
export class AppContext {
  constructor(
    @inject(RpcContext) readonly rpcContext: RpcContext,
    @inject(LoggerContext) readonly logger: LoggerContext,
    @inject(WalletContext) readonly walletContext: WalletContext
  ) {}
}

import { Connection } from '@solana/web3.js'
import { RpcClient } from 'helius-sdk'

import { RPC_URL } from '../constant'

export class RpcContext {
  private _connection: Connection
  private _rpc: RpcClient

  constructor() {
    this._connection = new Connection(RPC_URL, { commitment: 'confirmed' })
    this._rpc = new RpcClient(this.connection, 'helius-sdk')
  }

  get connection(): Connection {
    return this._connection
  }

  get rpc(): RpcClient {
    return this._rpc
  }

  set connection(connection: Connection) {
    this._connection = connection
  }

  set rpc(rpc: RpcClient) {
    this._rpc = rpc
  }
}

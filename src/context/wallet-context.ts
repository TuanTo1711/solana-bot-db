import { Keypair } from '@solana/web3.js'
import bs58 from 'bs58'

import { WALLET_PRIVATE_KEY } from '~/constant'

export class WalletContext {
  private _wallet: Keypair

  constructor() {
    this._wallet = this.fromSecretKey(WALLET_PRIVATE_KEY)
  }

  public get current() {
    return this._wallet
  }

  public get pubkey() {
    return this._wallet.publicKey
  }

  public get secret() {
    return this._wallet.secretKey
  }

  public set wallet(value: Keypair) {
    this._wallet = value
  }

  fromSecretKey(secretKey: string): Keypair {
    if (secretKey.startsWith('[')) {
      const raw = new Uint8Array(JSON.parse(secretKey))
      return Keypair.fromSecretKey(raw)
    }

    return Keypair.fromSecretKey(bs58.decode(secretKey))
  }

  public toString() {
    return this.pubkey.toBase58()
  }

  public toShortString() {
    const fullText = this.toString()
    return `${fullText.slice(0, 4)}...${fullText.slice(-4)}`
  }
}

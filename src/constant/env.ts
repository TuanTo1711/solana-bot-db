import dotenv from 'dotenv'

const retrieveEnvVariable = (variableName: string) => {
  dotenv.config({ override: true })
  const variable = process.env[variableName] || ''
  if (!variable) {
    process.exit(1)
  }
  return variable
}

export const RPC_URL = retrieveEnvVariable('RPC_URL')
export const WSS_URL = retrieveEnvVariable('WSS_URL')

export const WALLET_PRIVATE_KEY = retrieveEnvVariable('WALLET_PRIVATE_KEY')
export const dynamicWalletPrivateKey = () => retrieveEnvVariable('WALLET_PRIVATE_KEY')

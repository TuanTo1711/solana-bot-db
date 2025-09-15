import { PrismaClient } from '@prisma/client'
import { Container } from 'inversify'

const container = new Container({ autobind: true })
const prismaClient = new PrismaClient()
container.bind<PrismaClient>(PrismaClient).toConstantValue(prismaClient)

export { container }

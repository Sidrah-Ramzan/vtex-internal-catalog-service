import { IOClients } from '@vtex/api'
import { MyInternalClient } from './MyInternalClient'

export class Clients extends IOClients {
  public get myClient() {
    return this.getOrSet('myClient', MyInternalClient)
  }
}

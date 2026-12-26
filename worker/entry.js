import { DurableObject } from 'cloudflare:workers'
import { dispatchRoom } from './private-store.js'

export { default } from './index.js'

// One serializable store for this site's encrypted document and revocable passes.
export class PrivateRoom extends DurableObject {
  async fetch(request) {
    return dispatchRoom(request, this.ctx.storage, this.env)
  }
}


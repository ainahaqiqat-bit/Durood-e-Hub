import Dexie from 'dexie'

class DuroodEHubDatabase extends Dexie {
  constructor() {
    super('DuroodEHubDB')
    this.version(1).stores({
      sessions: '++id,count,timestamp',
    })
  }
}

export const db = new DuroodEHubDatabase()

/**
 * Save a session count to IndexedDB with a timestamp.
 * @param {number} count
 * @returns {Promise<{id: number, count: number, timestamp: string}>}
 */
export async function saveSessionCount(count) {
  const timestamp = new Date().toISOString()
  const id = await db.sessions.add({ count, timestamp })
  return { id, count, timestamp }
}

/**
 * Retrieve all saved sessions in descending order.
 * @returns {Promise<Array<{id:number,count:number,timestamp:string}>>}
 */
export async function getSavedSessions() {
  return db.sessions.orderBy('id').reverse().toArray()
}

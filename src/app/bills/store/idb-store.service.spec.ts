import { Bill } from './../bill'
import { IDBStoreService } from './idb-store.service'

describe('IDBStoreService', () => {
  const billMock: Bill = {
    id: 1234,
    uid: '17071234',
    address1: 'Adresszeile 1\nAdressezeile 2',
    title: 'Objekt: Adresse',
    descriptionTitle: 'Zusatz',
  } as any
  const billsMock = {
    1: billMock,
    2: billMock,
  }

  beforeEach(() => {
    indexedDB.deleteDatabase('sanheiBilling')
  })

  it('should store and read bills in the db', async () => {
    expect(await new IDBStoreService().loadFromIDB('bills')).toEqual({})
    await new IDBStoreService().storeInIDB('bills', billsMock)
    expect(await new IDBStoreService().loadFromIDB('bills')).toEqual(billsMock)
  })
})

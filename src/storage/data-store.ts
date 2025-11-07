import type { IDataStore, Person } from './storage.types'

export class DataStore implements IDataStore {
  constructor(private store: IDataStore) {}

  async connect(): Promise<void> {
    this.store.connect()
  }
  async disconnect(): Promise<void> {
    this.store.disconnect()
  }
  async addPerson(name: string): Promise<void> {
    this.store.addPerson(name);
  }
  async getPersons(): Promise<Person[]> {
    return this.store.getPersons();
  }
}

import { ref } from 'vue'
import type { IDataStore, Person } from './storage.types'

const persons = ref<Person[]>([])
const personIds = ref(1)

export class InMemoryStore implements IDataStore {
  async connect(): Promise<void> {
    console.log('connected')
  }

  async disconnect(): Promise<void> {
    console.log('disconnected')
  }
  async addPerson(name: string): Promise<void> {
    persons.value.push({ name, id: personIds.value++ })
  }
  async getPersons(): Promise<Person[]> {
    return persons.value
  }
}

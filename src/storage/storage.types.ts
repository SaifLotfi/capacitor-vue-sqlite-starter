export type Person = {
  id: number,
  name: string
}
export type IDataStore = {
  connect(): Promise<void>
  disconnect(): Promise<void>
  addPerson(name:string): Promise<void>
  getPersons(): Promise<Person[]>
}

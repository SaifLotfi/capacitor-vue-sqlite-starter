import type { IDataStore, Person } from './storage.types'
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite'
import { migrations } from './migrations'

const DB_NAME = 'starter'

export class SqliteStore implements IDataStore {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite)
  private db!: SQLiteDBConnection
  private dbVersion: number = 1

  private async getDbObject() {
    const ret = await this.sqlite.checkConnectionsConsistency()
    const isConn = (await this.sqlite.isConnection(DB_NAME, false)).result
    let localDb = null

    if (ret.result && isConn) {
      localDb = await this.sqlite.retrieveConnection(DB_NAME, false)
    } else {
      localDb = await this.sqlite.createConnection(
        DB_NAME,
        false,
        'no-encryption',
        this.dbVersion,
        false,
      )
    }

    return localDb
  }

  async runMigrations() {
    await this.db.executeSet([
      {
        statement: `CREATE TABLE IF NOT EXISTS migrations (
        migrationId INTEGER PRIMARY KEY
      );`,
        values: [],
      },
    ])

    const { values } = await this.db.query(
      'SELECT migrationId FROM migrations ORDER BY migrationId DESC LIMIT 1;',
    )

    const lastMigrationId = values?.[0]?.migrationId || 0

    const migrationsToBeRun = migrations
      .filter((migration) => migration.id > lastMigrationId)
      .sort((a, b) => a.id - b.id)

    const queriesToUpdateMigrationsTable = migrationsToBeRun.map((migration) => {
      return { statement: 'INSERT INTO migrations (migrationId) VALUES(?)', values: [migration.id] }
    })

    if (migrationsToBeRun.length)
      await this.db.executeSet(
        [
          ...migrationsToBeRun.flatMap((migration) => migration.statements),
          ...queriesToUpdateMigrationsTable,
        ],
        true,
      )
  }

  async connect(): Promise<void> {
    this.db = await this.getDbObject()

    await this.db.open()

    await this.runMigrations()
  }

  async disconnect(): Promise<void> {
    await this.db.close()
  }

  async addPerson(name: string): Promise<void> {
    await this.db.query(`INSERT INTO workers (name) VALUES ('${name}')`)
  }

  async getPersons(): Promise<Person[]> {
    const result = await this.db.query('SELECT * FROM person;')
    return result.values || []
  }
}

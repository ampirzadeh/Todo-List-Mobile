import Database, { Database as DbType, Options } from 'better-sqlite3'

const options: Options = {}
const database: DbType = new Database('./sqlite.db', options)

database.pragma('journal_mode = WAL');

export default database

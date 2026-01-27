/**
 * Database Connection Module
 * 
 * Handles SQLite database connection creation and management.
 * Provides a consistent way to access the database throughout the application.
 */

const sqlite3 = require('sqlite3')
const { open } = require('sqlite')

/**
 * Get a connection to the SQLite database
 * 
 * Creates and returns a database connection using the sqlite wrapper library.
 * The connection uses a file-based SQLite database stored at './database.sqlite'.
 * 
 * @async
 * @returns {Promise<Database>} A promise that resolves to a SQLite database connection
 * @throws {Error} If the database file cannot be opened or accessed
 * 
 * @example
 * const db = await getDbConnection();
 * const recipes = await db.all('SELECT * FROM recipes');
 */
async function getDbConnection() {
	return open({
		filename: './database.sqlite',
		driver: sqlite3.Database,
	})
}

module.exports = { getDbConnection }

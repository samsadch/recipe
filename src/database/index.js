/**
 * Database Module - Main Entry Point
 * 
 * Orchestrates database initialization and provides access to database utilities.
 * This module coordinates the creation of database tables and seeding of initial data.
 */

const { getDbConnection } = require('./connection')
const { createTables } = require('./schema')
const { createInitialRecords } = require('./seedData')

/**
 * Initialize the database
 * 
 * Performs complete database setup by:
 * 1. Establishing a database connection
 * 2. Creating required tables if they don't exist (schema)
 * 3. Seeding initial data if the database is empty
 * 
 * This function is idempotent - safe to call multiple times.
 * Should be called once when the application starts.
 * 
 * @async
 * @returns {Promise<void>} A promise that resolves when initialization is complete
 * @throws {Error} If database connection, table creation, or seeding fails
 * 
 * @example
 * // In your main application file
 * await initializeDb();
 * console.log('Database ready');
 */
async function initializeDb() {
	const db = await getDbConnection()
	await createTables(db)
	await createInitialRecords(db)
}

module.exports = { getDbConnection, initializeDb }

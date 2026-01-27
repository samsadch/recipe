/**
 * Database Schema Module
 * 
 * Defines and creates the database schema (table structure).
 * Contains DDL (Data Definition Language) statements for all database tables.
 */

/**
 * Create all required database tables
 * 
 * Creates the recipes table if it doesn't already exist.
 * Uses CREATE TABLE IF NOT EXISTS to ensure idempotency.
 * 
 * Table Structure:
 * - recipes: Stores recipe information
 *   - id: Auto-incrementing primary key
 *   - title: Recipe name (required)
 *   - description: Brief recipe description (optional)
 *   - ingredients: Newline-separated list of ingredients (optional)
 *   - method: Newline-separated cooking instructions (optional)
 * 
 * @async
 * @param {Database} db - SQLite database connection object
 * @returns {Promise<void>} A promise that resolves when tables are created
 * @throws {Error} If table creation fails due to database errors
 * 
 * @example
 * const db = await getDbConnection();
 * await createTables(db);
 */
async function createTables(db) {
	// Create the 'recipes' table to store recipe information
	await db.exec(`CREATE TABLE IF NOT EXISTS recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    ingredients TEXT,
    method TEXT,
    date_added TEXT
  )`)
}

module.exports = { createTables }

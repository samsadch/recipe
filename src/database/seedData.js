/**
 * Creates initial recipe records in the database if none exist, or updates existing records to ensure proper formatting.
 * 
 * This function performs two operations:
 * 1. If the recipes table is empty, it inserts three sample recipes (Spaghetti Carbonara, Chocolate Chip Cookies, and Caesar Salad)
 * 2. If records already exist, it updates them to ensure ingredients and method steps are properly separated by newlines
 * 
 * @async
 * @function createInitialRecords
 * @param {Object} db - The database connection object (typically from sqlite or sqlite3)
 * @param {Function} db.get - Method to execute a SELECT query that returns a single row
 * @param {Function} db.run - Method to execute INSERT or UPDATE queries
 * @param {Function} db.all - Method to execute a SELECT query that returns all matching rows
 * @returns {Promise<void>} A promise that resolves when all database operations are complete
 * @throws {Error} If any database operation fails
 * 
 * @example
 * import { createInitialRecords } from './seedData.js';
 * import sqlite3 from 'sqlite3';
 * 
 * const db = new sqlite3.Database('./recipes.db');
 * await createInitialRecords(db);
 */
/**
 * Database Seed Data Module
 * 
 * Populates the database with initial sample data.
 * Also handles data migration for existing records to ensure proper formatting.
 */

/**
 * Create initial recipe records and migrate existing data
 * 
 * Performs two main functions:
 * 1. Seeding: If the database is empty, inserts 3 sample recipes
 *    (Spaghetti Carbonara, Chocolate Chip Cookies, Caesar Salad)
 * 
 * 2. Migration: If recipes exist but lack newline formatting,
 *    reformats ingredients and methods to use newlines:
 *    - Ingredients: Splits on commas and joins with newlines
 *    - Method: Splits on periods and joins with newlines
 * 
 * This ensures compatibility with the Handlebars 'split' helper
 * which expects newline-delimited lists.
 * 
 * @async
 * @param {Database} db - SQLite database connection object
 * @returns {Promise<void>} A promise that resolves when seeding/migration is complete
 * @throws {Error} If database operations fail
 * 
 * @example
 * const db = await getDbConnection();
 * await createInitialRecords(db);
 */
async function createInitialRecords(db) {
	// Insert initial records into the 'recipes' table
	const recipesCount = await db.get(`SELECT COUNT(*) as count FROM recipes`)
	if (recipesCount.count === 0) {
		await db.run(`INSERT INTO recipes (title, description, ingredients, method, date_added) VALUES 
      ('Spaghetti Carbonara', 'Classic Italian pasta dish', '1 lb spaghetti\n4 oz pancetta\n3 eggs\n1 cup parmesan cheese', 'Cook spaghetti according to package directions\nFry pancetta until crispy\nMix eggs and cheese in a bowl\nCombine hot pasta with pancetta\nAdd egg mixture and toss quickly\nServe immediately', datetime('now', '-2 days')),
      ('Chocolate Chip Cookies', 'Classic homemade cookies', '2.25 cups flour\n1 cup butter\n0.75 cup brown sugar\n0.25 cup white sugar\n2 eggs\n2 cups chocolate chips', 'Preheat oven to 375°F\nMix dry ingredients in a bowl\nCream butter and sugars\nAdd eggs one at a time\nCombine wet and dry ingredients\nFold in chocolate chips\nBake 9-11 minutes', datetime('now', '-1 day')),
      ('Caesar Salad', 'Fresh salad with homemade dressing', '2 heads romaine lettuce\n4 anchovy fillets\n2 garlic cloves\n0.25 cup lemon juice\n0.5 cup parmesan cheese', 'Wash and chop romaine lettuce\nMince anchovies and garlic\nWhisk together lemon juice, anchovies, and garlic\nAdd parmesan cheese to dressing\nToss lettuce with dressing\nServe immediately', datetime('now')),
      ('Margherita Pizza', 'Traditional Italian pizza', '1 lb pizza dough\n1 cup tomato sauce\n8 oz fresh mozzarella\nFresh basil leaves\n2 tbsp olive oil\nSalt to taste', 'Preheat oven to 475°F\nRoll out pizza dough on a floured surface\nSpread tomato sauce evenly\nTear mozzarella and distribute on top\nDrizzle with olive oil\nBake for 12-15 minutes until crust is golden\nTop with fresh basil before serving', datetime('now', '-3 days')),
      ('Chicken Tikka Masala', 'Creamy Indian curry dish', '2 lbs chicken breast\n1 cup yogurt\n2 tbsp tikka masala spice\n1 can tomato sauce\n1 cup heavy cream\n2 onions\n4 garlic cloves\n2 tbsp butter', 'Cut chicken into cubes and marinate in yogurt and half the spices\nSauté onions and garlic in butter\nAdd remaining spices and tomato sauce\nAdd marinated chicken and cook until done\nStir in heavy cream\nSimmer for 10 minutes\nServe with rice or naan', datetime('now', '-5 days')),
      ('Beef Tacos', 'Mexican street-style tacos', '1 lb ground beef\n1 onion\n2 tbsp taco seasoning\n8 corn tortillas\n1 cup shredded cheese\nLettuce\nTomatoes\nSour cream\nSalsa', 'Brown ground beef with diced onion\nAdd taco seasoning and water, simmer\nWarm tortillas in a dry pan\nFill tortillas with beef mixture\nTop with cheese, lettuce, and tomatoes\nAdd sour cream and salsa to taste\nServe immediately', datetime('now', '-4 days')),
      ('Greek Moussaka', 'Layered eggplant casserole', '2 large eggplants\n1 lb ground lamb\n2 onions\n2 cans crushed tomatoes\n3 cups béchamel sauce\n1 cup parmesan cheese\nCinnamon\nOlive oil', 'Slice and salt eggplant, let sit 30 minutes\nBrush eggplant with oil and roast\nBrown lamb with onions\nAdd tomatoes and cinnamon, simmer\nLayer eggplant and meat sauce in baking dish\nTop with béchamel and parmesan\nBake at 350°F for 45 minutes', datetime('now', '-6 days')),
      ('Thai Green Curry', 'Spicy coconut curry', '2 tbsp green curry paste\n1 can coconut milk\n1 lb chicken thigh\n1 cup bamboo shoots\n1 red bell pepper\nThai basil\nFish sauce\n1 tbsp palm sugar', 'Heat curry paste in a pot until fragrant\nAdd half the coconut milk, stir well\nAdd chicken and cook through\nAdd remaining coconut milk and vegetables\nSeason with fish sauce and sugar\nSimmer until vegetables are tender\nGarnish with Thai basil\nServe with jasmine rice', datetime('now', '-7 days')),
      ('French Onion Soup', 'Classic bistro soup', '4 large onions\n4 cups beef broth\n1 cup white wine\n4 tbsp butter\n4 slices French bread\n1 cup gruyere cheese\nThyme\nBay leaf', 'Slice onions thinly\nCook onions in butter until caramelized (30-40 minutes)\nAdd wine and deglaze pan\nAdd broth, thyme, and bay leaf\nSimmer for 30 minutes\nToast bread slices\nLadle soup into oven-safe bowls\nTop with bread and cheese, broil until melted', datetime('now', '-8 days')),
      ('Japanese Ramen', 'Rich noodle soup', '4 cups chicken broth\n2 tbsp miso paste\n2 tbsp soy sauce\n4 oz ramen noodles\n2 soft-boiled eggs\n4 oz pork belly\nGreen onions\nNori sheets\nSesame seeds', 'Simmer broth with miso and soy sauce\nCook ramen noodles according to package\nSear pork belly until crispy\nSoft-boil eggs and halve them\nPlace noodles in bowls\nLadle hot broth over noodles\nTop with pork, eggs, green onions, and nori\nSprinkle with sesame seeds', datetime('now', '-9 days'))`)
	} else {
		// Check if date_added column exists, if not add it
		const columns = await db.all(`PRAGMA table_info(recipes)`)
		const hasDateAdded = columns.some(col => col.name === 'date_added')
		
		if (!hasDateAdded) {
			await db.run(`ALTER TABLE recipes ADD COLUMN date_added TEXT`)
			// Update existing records with current timestamp
			await db.run(`UPDATE recipes SET date_added = datetime('now') WHERE date_added IS NULL`)
		}
		// Update existing records to add newlines if they don't have them
		const recipes = await db.all('SELECT * FROM recipes')
		for (const recipe of recipes) {
			// Check if method contains newlines
			if (recipe.method && !recipe.method.includes('\n')) {
				// Update method with newlines by splitting on periods and joining with newlines
				const updatedMethod = recipe.method
					.split('. ')
					.map(step => step.trim())
					.filter(step => step.length > 0)
					.map(step => step.endsWith('.') ? step : step + '.')
					.join('\n')
				
				// Update ingredients with newlines by splitting on commas
				const updatedIngredients = recipe.ingredients
					.split(', ')
					.map(ingredient => ingredient.trim())
					.filter(ingredient => ingredient.length > 0)
					.join('\n')
				
				await db.run(
					'UPDATE recipes SET ingredients = ?, method = ? WHERE id = ?',
					[updatedIngredients, updatedMethod, recipe.id]
				)
			}
		}
	}
}

module.exports = { createInitialRecords }

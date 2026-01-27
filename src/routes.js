const express = require('express')
const { getDbConnection } = require('./database')

const router = express.Router()

/**
 * GET /
 * 
 * Home page route
 * Renders the home page template with the application title
 * 
 * @returns {HTML} Renders the 'home' view with title
 */
router.get('/', (req, res) => {
	res.render('home', { title: 'Recipe App' })
})

/**
 * GET /recipes
 * 
 * List all recipes
 * Fetches all recipes from the database and displays them in a list view
 * Sorted by title in ascending order (alphabetically)
 * 
 * @returns {HTML} Renders the 'recipes' view with array of all recipes
 * @example
 * Response includes recipes with fields: id, title, description, ingredients, method, date_added
 */
router.get('/recipes', async (req, res) => {
	const db = await getDbConnection()
	const recipes = await db.all('SELECT * FROM recipes ORDER BY title ASC')
	res.render('recipes', { recipes })
})

/**
 * GET /recipes/:id
 * 
 * View a single recipe
 * Fetches and displays details of a specific recipe by its ID
 * 
 * @param {number} id - Recipe ID from URL parameter
 * @returns {HTML} Renders the 'recipe' view with single recipe details
 * @example
 * GET /recipes/1 - Returns details for recipe with id=1
 */
router.get('/recipes/:id', async (req, res) => {
	const db = await getDbConnection()
	const recipeId = req.params.id
	const recipe = await db.get('SELECT * FROM recipes WHERE id = ?', [recipeId])
	res.render('recipe', { recipe })
})

/**
 * POST /recipes
 * 
 * Create a new recipe
 * Accepts recipe data from form submission and inserts it into the database
 * Automatically sets date_added to current timestamp
 * 
 * @body {string} title - Recipe title (required)
 * @body {string} ingredients - Newline-separated list of ingredients (required)
 * @body {string} method - Newline-separated cooking instructions (required)
 * @returns {Redirect} Redirects to /recipes (list view) after successful creation
 * @example
 * POST /recipes
 * Body: { title: "Pasta", ingredients: "pasta\nsauce", method: "Boil\nMix" }
 */
router.post('/recipes', async (req, res) => {
	const db = await getDbConnection()
	const { title, ingredients, method } = req.body
	const dateAdded = new Date().toISOString()
	await db.run('INSERT INTO recipes (title, ingredients, method, date_added) VALUES (?, ?, ?, ?)', [
		title,
		ingredients,
		method,
		dateAdded,
	])
	res.redirect('/recipes')
})

/**
 * POST /recipes/:id/edit
 * 
 * Update an existing recipe
 * Accepts updated recipe data from form submission and updates the database record
 * 
 * @param {number} id - Recipe ID from URL parameter
 * @body {string} title - Updated recipe title (required)
 * @body {string} ingredients - Updated newline-separated ingredients (required)
 * @body {string} method - Updated newline-separated cooking instructions (required)
 * @returns {Redirect} Redirects to /recipes/:id (detail view) after successful update
 * @example
 * POST /recipes/1/edit
 * Body: { title: "Updated Pasta", ingredients: "pasta\nsauce\ncheese", method: "Boil\nMix\nServe" }
 */
router.post('/recipes/:id/edit', async (req, res) => {
	const db = await getDbConnection()
	const recipeId = req.params.id
	const { title, ingredients, method } = req.body
	await db.run('UPDATE recipes SET title = ?, ingredients = ?, method = ? WHERE id = ?', [
		title,
		ingredients,
		method,
		recipeId,
	])
	res.redirect(`/recipes/${recipeId}`)
})

/**
 * POST /recipes/:id/delete
 * 
 * Delete an existing recipe
 * Removes a recipe from the database by its ID
 * 
 * @param {number} id - Recipe ID from URL parameter
 * @returns {Redirect} Redirects to /recipes (list view) after successful deletion
 * @example
 * POST /recipes/1/delete - Deletes recipe with id=1
 */
router.post('/recipes/:id/delete', async (req, res) => {
	const db = await getDbConnection()
	const recipeId = req.params.id
	await db.run('DELETE FROM recipes WHERE id = ?', [recipeId])
	res.redirect('/recipes')
})

/**
 * GET /health
 * 
 * Health check endpoint for deployment monitoring
 * Returns JSON with status and timestamp
 * 
 * @returns {JSON} Health status object
 */
router.get('/health', (req, res) => {
	res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

//get a random recipe order by ID Descending
router.get('/recipes/random', async (req, res) => {
	const db = await getDbConnection()
	const recipe = await db.get('SELECT * FROM recipes ORDER BY ID DESC LIMIT 1')
	res.render('recipe', { recipe })
})

module.exports = router

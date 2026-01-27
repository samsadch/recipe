# Recipe App - AI Coding Agent Instructions

## Architecture Overview

This is a **server-rendered Express.js + SQLite CRUD application** for managing recipes. The app follows a traditional MVC-like pattern without a framework:

- **Views**: Handlebars templates (`.hbs`) in `views/` with a main layout at `views/layouts/main.hbs`
- **Controllers**: Express route handlers in `src/routes.js` (single file, ~130 lines)
- **Model**: SQLite database accessed via the `sqlite` wrapper library
- **Database**: Auto-initialized on startup in `index.js` via `initializeDb()`

**Key architectural decisions:**
- All database interactions use async/await with the `sqlite` promise-based wrapper
- No ORM - raw SQL queries throughout
- Single-file routing (`src/routes.js`) keeps all endpoints discoverable in one place
- Database schema uses newline-separated text fields for ingredients/method (not JSON)

## Database Layer

**Location:** `src/database/` with three modules:
- `connection.js` - Returns db connection to `./database.sqlite`
- `schema.js` - Creates tables via `CREATE TABLE IF NOT EXISTS`
- `seedData.js` - Inserts 10+ sample recipes on first run

**Table schema (recipes):**
```sql
id INTEGER PRIMARY KEY AUTOINCREMENT
title TEXT NOT NULL
description TEXT
ingredients TEXT  -- newline-separated (\n)
method TEXT       -- newline-separated (\n)
date_added TEXT   -- ISO string
```

**Critical pattern:** Ingredients and method are stored as `\n`-delimited strings, NOT arrays or JSON. When creating/updating recipes, always join array items with `\n`.

**To reset database:** `rm -f database.sqlite && npm start` (auto-recreates with seed data)

## Route Patterns

All routes in `src/routes.js` follow REST-like conventions:

- `GET /` - Home page
- `GET /recipes` - List all recipes (alphabetically by title)
- `GET /recipes/:id` - View single recipe details
- `POST /recipes` - Create new recipe (redirects to `/recipes`)
- `POST /recipes/:id/edit` - Update recipe (redirects to `/recipes/:id`)
- `POST /recipes/:id/delete` - Delete recipe (redirects to `/recipes`)

**Forms use POST (not PUT/DELETE)** since this is server-rendered HTML, not a REST API.

**Redirect pattern:** All POST routes redirect after mutation:
```javascript
await db.run('INSERT INTO recipes ...')
res.redirect('/recipes')  // Always redirect, never render directly
```

## Handlebars Patterns

**Custom helpers** defined in `index.js`:
- `truncate` - Truncate string to length with ellipsis
- `split` - Split string by delimiter (used for `\n` separation)
- `add` - Add two numbers (for step numbering)
- `newline` - Returns `\n` character

**Critical usage pattern for ingredients/method:**
```handlebars
{{#each (split recipe.ingredients (newline))}}
  <div class="ingredient">{{this}}</div>
{{/each}}
```

**Forms pattern:** All forms use `method="POST"` and `application/x-www-form-urlencoded`:
```handlebars
<form action="/recipes/{{recipe.id}}/edit" method="POST">
  <input type="text" name="title" value="{{recipe.title}}" required>
  <textarea name="ingredients" required>{{recipe.ingredients}}</textarea>
  <button type="submit">Update Recipe</button>
</form>
```

**Delete pattern:** Use inline form with confirmation:
```handlebars
<form action="/recipes/{{id}}/delete" method="POST" style="display: inline;" 
      onsubmit="return confirm('Are you sure?');">
  <button type="submit" class="btn btn-danger">Delete</button>
</form>
```

## Testing

**Framework:** Jest with Supertest
**Test files:** `__tests__/*.test.js`
**Run tests:** `npm test` or `npm run test:watch`

**Test database pattern:**
- Separate test DB at `./test-database.sqlite`
- Mock `src/database` module to use `test-database.js` connection
- Each test creates fresh DB via `beforeEach` → `initializeTestDb()`
- Schema in `__tests__/test-database.js` must match production schema

**Testing routes:**
```javascript
const response = await request(app)
  .post('/recipes')
  .send({ title: 'Test', ingredients: 'a\nb', method: 'step1\nstep2' });

expect(response.status).toBe(302); // Redirect
expect(response.headers.location).toBe('/recipes');
```

**When adding DB fields:** Update BOTH `src/database/schema.js` AND `__tests__/test-database.js` schemas.

## Development Workflow

**Start dev server:** `npm start` (or `npm run dev` for auto-reload with nodemon)
**Run tests:** `npm test`
**Access app:** `http://localhost:3000`

**Adding new routes:**
1. Add route handler in `src/routes.js` with JSDoc comments
2. Create/update Handlebars template in `views/`
3. Add test in `__tests__/routes.test.js`
4. Verify with `npm test`

**Adding seed data:** Edit `src/database/seedData.js` → add to the INSERT VALUES list with `\n` separators

## Styling

**CSS file:** `public/style.css` with pre-defined classes:
- Buttons: `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.btn-sm`
- Forms: `.form-group`, `.form-actions`
- Cards: `.recipe-card`, `.recipes-grid`
- Containers: `.recipe-container`, `.recipes-container`

**No CSS framework** - all styling is custom. Add new styles to `public/style.css`.

## Common Pitfalls

1. **Newlines in data:** Always use `\n` for ingredients/method, NOT commas or periods
2. **Test schema mismatch:** If tests fail with 500 errors, check test DB schema matches production
3. **Database locking:** Only one write operation at a time - don't run parallel inserts/updates
4. **Redirect after POST:** Never `res.render()` after mutations - always `res.redirect()`
5. **Date fields:** Use `new Date().toISOString()` for `date_added` field
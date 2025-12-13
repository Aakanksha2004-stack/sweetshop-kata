# Setting Up Database Using pgAdmin

If you have PostgreSQL installed but `psql` command is not available, you can use pgAdmin (the GUI tool that comes with PostgreSQL).

## Steps:

1. **Open pgAdmin**
   - Search for "pgAdmin" in Windows Start menu
   - It usually opens in your web browser

2. **Connect to PostgreSQL Server**
   - Enter the password you set during PostgreSQL installation
   - Click "Save Password" if you want

3. **Create the Database**
   - Right-click on "Databases" in the left sidebar
   - Select "Create" → "Database..."
   - Name: `sweetshop`
   - Click "Save"

4. **Run the Schema**
   - Right-click on the `sweetshop` database
   - Select "Query Tool"
   - Open the file `backend/db/schema.sql` in a text editor
   - Copy all the SQL content
   - Paste it into the Query Tool
   - Click "Execute" (or press F5)

5. **Verify Tables Created**
   - Expand `sweetshop` → `Schemas` → `public` → `Tables`
   - You should see `users` and `sweets` tables

6. **Update backend/.env**
   Create or edit `backend/.env` with:
   ```
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/sweetshop
   PORT=4000
   JWT_SECRET=your-secret-key-change-this-in-production
   ```
   Replace `YOUR_PASSWORD` with your PostgreSQL password.

## Done! ✅

Now you can start the backend and frontend servers.


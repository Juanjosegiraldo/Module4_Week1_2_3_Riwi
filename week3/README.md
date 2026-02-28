# StreamHub MongoDB Management

This project contains a MongoDB script to manage users, audiovisual content, and ratings for a streaming platform.

## How to Run

You have two main ways to use the `streamhub_script.js` file:

### 1. Using MongoDB Compass (Easiest)
1. Open **MongoDB Compass** and connect to your database.
2. Click on the **>_ Mongosh** tab at the bottom of the screen.
3. **Copy and paste** the code from `streamhub_script.js` into the terminal and press Enter.

### 2. Loading the File directly in Mongosh
If you are using the terminal (Mongosh CLI):
1. Open your terminal.
2. Connect to your MongoDB instance.
3. Run the following command:
   ```bash
   load("[ABSOLUTE PATH]/streamhub_script.js")
   ```

## Features
- **Database setup**: Automatically creates and uses `streamhub_db`.
- **Data Insertion**: Adds users, movies, and series.
- **Queries**: Advanced searches using operators like `$gt`, `$exists`, and `$regex`.
- **Indexes**: Performance optimization for genres and emails.
- **Aggregations**: Generates reports for average duration and cast lists.

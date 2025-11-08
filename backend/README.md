# Ecom Backend (simple)

This is a minimal Node.js backend that uses MySQL for storage and sends emails after checkout.

Quick setup

1. Copy `.env.example` to `.env` and fill values (DB and SMTP credentials).
2. Create the database and run the SQL in `init.sql` to create tables and sample data.
   - Example (Windows PowerShell):
     mysql -u root -p < "e:\Tech\Ecommerce Assignment - Cognito\backend\init.sql"
3. Install dependencies:
   npm install
4. Start server:
   npm start

APIs

- GET /products - list products
- GET /products/:id - get product details
- POST /orders - place an order (body contains customer and items)

Order payload example

{
  "customer": { "name": "John Doe", "email": "john@example.com" },
  "items": [ { "product_id": 1, "quantity": 2 } ]
}

On success the order is stored and a confirmation email is sent to the customer's email.

Next steps / Improvements

- Add input validation and authentication
- Add tests and CI
- Use migrations (e.g., knex, sequelize) for schema management

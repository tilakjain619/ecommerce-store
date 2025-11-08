Ecommerce Webapp — with OTP checkout flow
---
Small example e‑commerce app (Next frontend + Express + MySQL backend). This workspace includes a simple checkout flow that now uses an email OTP to verify orders before creating them in the database.

Quick overview
--------------
- Frontend: Next.js (app/) — checkout page wired to an OTP flow.
- Backend: Express (backend/src) — product listing, order creation, and new OTP endpoints.
- Database: MySQL. The SQL schema is in `backend/init.sql` (includes `products`, `orders`, `order_items`, and `otps`).

Prerequisites
-------------
- Node.js (v18+ recommended)
- npm
- MySQL server
- Optional: SMTP credentials for sending real OTP emails (or use logs / DB for local testing)

Environment
-----------
Create a `.env` file in `backend/` with at least the following:

- DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME
- PORT (optional, defaults to 8000)
- SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS (optional — if absent, email sending may fail)
- FROM_EMAIL, FROM_NAME (optional)

Frontend can be pointed to the API using the env var `NEXT_PUBLIC_API_URL` (defaults to http://localhost:8000).

Quick start (Windows PowerShell)
-------------------------------

1) Initialize the database schema

```powershell
# run these with MySQL client; example using mysql.exe
mysql -u root -p < backend/init.sql
```

2) Start the backend

```powershell
cd 'e:\Tech\Ecommerce Assignment - Cognito\backend'
npm install
# set up .env then
npm run dev
```

3) Start the frontend

```powershell
cd 'e:\Tech\Ecommerce Assignment - Cognito\frontend'
npm install
# optionally set NEXT_PUBLIC_API_URL=http://localhost:8000
npm run dev
```

OTP checkout flow (how it works)
-------------------------------
1. User fills billing/customer fields on the checkout page.
2. User clicks "Send OTP" (top-right or inline in the Customer panel). The frontend POSTs the full order preview to `/orders/send-otp`.
3. Backend stores a short-lived OTP (table `otps`) and attempts to email it to the customer (best-effort).
4. User enters OTP in the Customer panel and clicks "Verify". Frontend POSTs { otpId, code } to `/orders/verify-otp`.
5. Backend verifies OTP, creates the order transactionally (checks stock, inserts order + items, decrements stock), marks the OTP used, and attempts to send a confirmation email.

Relevant API endpoints
----------------------
- GET /products — list products (existing)
- POST /orders — original immediate order path (kept for reference)
- POST /orders/send-otp — new: store OTP and email it (body: full preview { customer, billing, items })
- POST /orders/verify-otp — new: verify OTP and create order (body: { otpId, code })

Testing tips
------------
- If SMTP is not configured, OTP emails may not be sent. For local tests you can inspect the `otps` table in the database to read the code.
- Backend logs will print mailer errors if email sending fails.
- Use browser devtools Network tab to inspect the JSON responses from `/orders/send-otp` and `/orders/verify-otp`.

UX notes
--------
- The checkout UI requires billing fields (first name, email, address, city, post code, country) before Send OTP is enabled.
- The top-right action button now shows "Send OTP" / "Resend OTP" and is disabled until required fields are present.
- OTP entry and Verify button are in the Customer panel.
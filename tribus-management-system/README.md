# Tribus Management System

## Local setup

1. Copy the environment values below into `tribus-management-system/.env` and replace the example secrets. Use a unique `JWT_SECRET` of at least 40 characters.

   ```dotenv
   POSTGRES_DB=tribus
   POSTGRES_USER=tribus_app
   POSTGRES_PASSWORD=replace-with-a-long-random-password
   POSTGRES_HOST=127.0.0.1
   POSTGRES_PORT=5432
   API_PORT=4000
   API_HOST=127.0.0.1
   JWT_SECRET=replace-with-a-random-secret-at-least-40-characters
   CORS_ORIGINS=http://localhost:5173,http://localhost:5174
   TRUST_PROXY_HOPS=0
   MINIO_ROOT_USER=replace-with-a-storage-username
   MINIO_ROOT_PASSWORD=replace-with-a-long-random-storage-password
   S3_ENDPOINT=http://127.0.0.1:9000
   S3_BUCKET=tribus-media
   S3_REGION=us-east-1
   ```

2. Start PostgreSQL from `tribus-management-system`:

   ```powershell
   docker compose up -d database storage
   ```

3. From `tribus-management-system/backend/api`, install dependencies if needed and apply the migrations:

   ```powershell
   npm install
   npm run db:migrate
   ```

4. Create the first administrator. Temporarily set `ADMIN_FULL_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in the `.env` file. The password must be at least 12 characters. Then run:

   ```powershell
   npm run admin:create
   ```

   Remove those three bootstrap values from `.env` after the account has been created.

5. Start the API from `tribus-management-system/backend/api`:

   ```powershell
   npm run dev
   ```

6. Start the website and management dashboard in separate terminals with `npm run dev` from their respective frontend directories. Their Vite development servers proxy `/api` requests to `http://localhost:4000`.

The website's contact form stores submissions in PostgreSQL. Staff sign in to the dashboard with the administrator account, view and update enquiry statuses, and the dashboard reads live enquiry data from the API.

Administrators with user-management access can add accounts in **Users & Roles** and assign one or more seeded roles. The selected roles determine which modules and actions the account can access. A generated temporary password is displayed once after account creation; share it securely. The new user must replace it before protected API access is enabled.

Users with `news.manage` can create, edit, and delete draft articles in **News & Media**. Users also need `news.publish` to publish, change, or delete already-published articles. Published articles appear at `/news` on the public website. Each article can have a cover and gallery with up to 10 JPEG, PNG, or WebP images total (5 MB maximum per image), stored in the S3-compatible `storage` service. The API creates the configured bucket on the first upload.

Users with `careers.manage` can create, publish, and close job openings in **Careers**. Published positions appear on the website's **Careers** page and accept applications until their optional deadline. Applicants must attach a PDF or DOCX résumé and may add up to four supporting documents; each file can be up to 5 MB. Files are stored privately and can only be downloaded by staff with `applications.documents.download`. Staff with `applications.view` can review submissions in the dashboard's **Applications** module; `applications.manage` allows them to update applicant status. Public submissions are rate-limited.

## Production

Serve the API behind HTTPS. Route `/api` to the API service and either keep the frontends and API same-origin or set `VITE_API_BASE_URL` at frontend build time to the API origin. For a separate API origin, add the exact frontend origins to `CORS_ORIGINS`. If deploying behind a trusted reverse proxy, set `TRUST_PROXY_HOPS` to the known proxy hop count; do not trust arbitrary forwarded headers.

The API listens on loopback by default. Set `API_HOST=0.0.0.0` only when required by the deployment network/container, and restrict external access through the firewall or reverse proxy. The in-memory sign-in and public-submission rate limits are per API process; use an edge or shared rate limiter when running multiple API instances.

Access tokens expire after 15 minutes. While the dashboard is open, it silently renews them through a database-backed, HttpOnly refresh session when an API request detects an expired token. Refresh sessions expire seven days after sign-in; signing out revokes the current session. A page reload still requires signing in again.

# Orange Global Tech — Spring Boot + Java + MySQL

This is the existing multi-page Orange Global Tech website integrated into a Java 21 / Spring Boot application. The original HTML, CSS, JavaScript, logo, service pages, industry pages, insight pages and subpoint navigation are preserved under `src/main/resources/static/`.

## Included functionality

- Existing responsive frontend and all page navigation.
- Spring Boot REST API.
- MySQL connection through Spring Data JPA / Hibernate.
- Contact form submits to `POST /api/contact` and saves enquiries in `contact_enquiries`.
- Admin can list/delete contact enquiries through `/api/admin/contacts`.
- Database-backed CRUD APIs for Services, Industries and Insights:
  - Public read: `GET /api/services`, `GET /api/industries`, `GET /api/insights`.
  - Admin create/update/delete: `/api/admin/services`, `/api/admin/industries`, `/api/admin/insights`.
- Protected admin dashboard at `/admin/index.html` with contact enquiry list and content management form.
- HTTP Basic admin authentication; credentials are configurable through environment variables.

**Note:** The existing public service/industry/insight detail pages remain the original static content and navigation. The CRUD endpoints let an administrator store/manage database records. They do not automatically regenerate the static pages from those records; dynamic page rendering can be added as a next phase.

## Requirements

- JDK 21
- Maven 3.9+
- MySQL Server 8+
- Eclipse / Spring Tool Suite / IntelliJ IDEA

## 1. Create the database

Run in MySQL Workbench:

```sql
CREATE DATABASE orange_global_tech;
```

The JDBC URL also has `createDatabaseIfNotExist=true`, but creating the database manually first is recommended.

## 2. Configure credentials

Open `src/main/resources/application.properties`.

Defaults are:

- MySQL username: `root`
- MySQL password: `change_me`
- Admin username: `admin`
- Admin password: `ChangeThisAdminPassword123!`

Change these before running. Prefer environment variables instead of committing real passwords:

- `DB_URL` (optional; default points to local `orange_global_tech`)
- `DB_USERNAME`
- `DB_PASSWORD`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`

For PowerShell, for example:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
$env:ADMIN_USERNAME="admin"
$env:ADMIN_PASSWORD="a-strong-private-password"
```

Keep credentials private and do not commit them to GitHub.

## 3. Import and run in Eclipse

1. Extract this ZIP.
2. In Eclipse choose **File → Import → Maven → Existing Maven Projects**.
3. Select the extracted project folder (the folder containing `pom.xml`).
4. Finish the import and wait for Maven dependencies to download.
5. Update the MySQL credentials.
6. Right-click the project → **Run As → Spring Boot App** (or run `OrangeGlobalTechApplication.java`).
7. Open `http://localhost:8080`.

Spring Boot serves the existing website from `src/main/resources/static/`. Do not run it with Live Server when testing database operations; use the Spring Boot URL.

## 4. Test the contact form

1. Open `http://localhost:8080/contact.html`.
2. Fill in name, email and project message, then submit.
3. The browser sends JSON to `POST /api/contact`.
4. Check the saved row in MySQL:

```sql
USE orange_global_tech;
SELECT * FROM contact_enquiries ORDER BY id DESC;
```

Hibernate creates/updates the tables automatically because `spring.jpa.hibernate.ddl-auto=update` is configured.

## 5. Open the admin dashboard

Open `http://localhost:8080/admin/index.html`. The browser asks for the admin username and password. Use the values configured by `ADMIN_USERNAME` and `ADMIN_PASSWORD` (or the defaults above if not changed).

The dashboard supports:
- Viewing and deleting contact enquiries.
- Creating, editing and deleting Services, Industries and Insights records.

Public API endpoints:
- `GET http://localhost:8080/api/services`
- `GET http://localhost:8080/api/industries`
- `GET http://localhost:8080/api/insights`

Admin APIs require authentication.

## Important deployment notes

- Change all default credentials before deployment.
- Use HTTPS in production.
- Restrict database network access and use a dedicated least-privilege MySQL account rather than `root`.
- Configure CORS only if the frontend and backend are hosted on different origins; this project is designed to be served from the same Spring Boot origin.
- Add stronger validation, rate limiting, backups and production secret management before exposing the application publicly.

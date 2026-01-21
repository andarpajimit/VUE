# Resume Submission Form - Project Setup (Windows with PostgreSQL)

## 1. Prerequisites

- Node.js must be installed (version 14 or above)
- PostgreSQL must be installed and running
- PGAdmin should be available to manage the PostgreSQL database

---

## 2. Frontend Setup (Vue 2 + View UI)

### Step-by-step:

- Install project dependencies in terminal for both folders (Frontend and Backend):
  ```bash
  npm install
  ```

- Start the development server:
  ```bash
  npm run serve
  ```

- Open the browser and go to:
  ```
  http://localhost:8080
  ```

---

## 3. PostgreSQL Setup (using PGAdmin)

- Open PGAdmin and log in  
- Setup a password  
- Create a new database and set a name  

---

## Backend Folder Setup

- Inside `.env` file, edit based on your PostgreSQL configuration and save it.

**Only change below this line and you're good to go!!**
```env
DB_NAME=vueResumeDB
DB_PASS=0264
```

- Run the following SQL to create the applicants table:
```sql
CREATE TABLE applicants (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(150),
  phone_number VARCHAR(20),
  position_applied_for VARCHAR(100),
  preferred_interview_date DATE,
  joining_date DATE,
  about TEXT
);
```

---

## Run Project

- Open terminal in both the **frontend** and **backend** folders
- Run:
  ```bash
  npm run serve
  ```

- Your project will be live at:
  ```
  http://localhost:8080
  ```

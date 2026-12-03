# Task 2 - Student Registration Form with CRUD

Stack: XAMPP (Apache + MySQL) | PHP backend | MySQL database | React (Vite) frontend

## Folder structure
```
student-crud/
├── database/students.sql      -> import into MySQL
├── backend/                   -> copy to C:\xampp\htdocs\student-api\
│   ├── config.php
│   └── students.php
└── frontend/                  -> React app
```

## Setup
1. Start **Apache** and **MySQL** in the XAMPP Control Panel.
2. Open http://localhost/phpmyadmin -> **Import** -> choose `database/students.sql` -> Go.
3. Copy the `backend` folder into `C:\xampp\htdocs\` and rename it `student-api`.
   Test: http://localhost/student-api/students.php  (should return JSON)
4. In `frontend`, run:
   ```
   npm install
   npm run dev
   ```
5. Open http://localhost:5173

If your API URL differs, edit `frontend/.env` (VITE_API_URL) and restart `npm run dev`.

## API
| Method | URL | Action |
|---|---|---|
| GET | students.php | Read all |
| GET | students.php?id=1 | Read one |
| POST | students.php | Create |
| PUT | students.php?id=1 | Update |
| DELETE | students.php?id=1 | Delete |

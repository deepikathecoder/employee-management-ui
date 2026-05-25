# Employee Management System - Frontend UI

A modern Employee Management System frontend built using **React.js** for managing employee records with a clean and responsive UI.

This application allows users to:

- View employee list
- Add new employees
- Edit employee details
- Delete employees
- Integrate with Spring Boot backend APIs
- Perform CRUD operations with MySQL persistence

---

## 🚀 Tech Stack

### Frontend

- React.js
- React Router DOM
- Axios
- Bootstrap 5
- React Icons
- JavaScript (ES6)

### Backend (Integrated)

- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven

---

## 📂 Project Structure

```text
src
│── components
│   └── Navbar.js
│
│── pages
│   ├── EmployeeList.js
│   ├── AddEmployee.js
│   └── EditEmployee.js
│
│── services
│   └── EmployeeService.js
│
│── App.js
│── index.js
```

---

## ✨ Features

### 1. Employee List

Displays all employees in a modern dashboard table.

Features:
- Responsive table
- Clean UI
- Edit employee
- Delete employee
- Add employee navigation

---

### 2. Add Employee

Users can:

- Add employee name
- Email
- Department
- Salary

API Used:

```http
POST /api/employees
```

---

### 3. Edit Employee

Users can update employee information.

Implemented using:

```http
PATCH /api/employees/{id}
```

Supports partial updates.

Example:

```json
{
  "salary": 200000
}
```

---

### 4. Delete Employee

Users can remove employees.

API:

```http
DELETE /api/employees/{id}
```

---

## 🔄 Application Flow

```text
Employee List
      ↓
Add Employee
      ↓
Save Employee
      ↓
Spring Boot API
      ↓
MySQL Database
      ↓
Updated Employee List
```

Edit Flow:

```text
Employee List
      ↓
Click Edit
      ↓
Load Existing Data
      ↓
Update Employee
      ↓
PATCH API
      ↓
Updated Employee List
```

Delete Flow:

```text
Employee List
      ↓
Delete Employee
      ↓
DELETE API
      ↓
Refresh List
```

---

## 🔌 API Integration

Base URL:

```http
http://localhost:8080/api/employees
```

Implemented APIs:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/employees | Get all employees |
| GET | /api/employees/{id} | Get employee by id |
| POST | /api/employees | Create employee |
| PATCH | /api/employees/{id} | Update employee |
| DELETE | /api/employees/{id} | Delete employee |

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone <your-repository-url>
```

---

### 2. Navigate to Project

```bash
cd employee-management-ui
```

---

### 3. Install Dependencies

```bash
npm install
```

---

### 4. Run React Application

```bash
npm start
```

Application runs on:

```http
http://localhost:3000
```

---

## 🔧 Required Packages

Install dependencies:

```bash
npm install react-router-dom
npm install axios
npm install bootstrap
npm install react-icons
```

---

## 🎨 UI Highlights

- Clean modern dashboard
- Responsive layout
- Premium form design
- Rounded UI components
- Modern employee table
- Icon-based actions
- Professional spacing and typography

---

## 📸 Screens Included

- Employee Dashboard
- Add Employee Form
- Edit Employee Form
- Delete Confirmation

---

## 🧠 Key Concepts Implemented

### React Concepts

- Functional Components
- Hooks (`useState`, `useEffect`)
- Routing (`react-router-dom`)
- Navigation (`useNavigate`)
- URL Params (`useParams`)
- API Calls using Axios
- State Management

### Backend Integration

- REST APIs
- CRUD Operations
- PATCH API
- JSON Request/Response
- MySQL Persistence

---

## 🔥 Future Enhancements

- JWT Authentication
- Role-Based Access
- Search Employee
- Pagination
- Sorting
- Dashboard Analytics
- Toast Notifications
- Dark Mode

---

## 👩‍💻 Author

**Deepika Vijay**

Senior Software Engineer | Java | Spring Boot | React | Microservices

GitHub:
https://github.com/deepikathecoder

LinkedIn:
https://www.linkedin.com/in/deepika-vijay-783b8825/

---

## ⭐ If you like this project

Star this repository and follow for more projects.
````



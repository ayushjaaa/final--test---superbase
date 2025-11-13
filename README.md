# 🧩 Authentication & Role-Based Dashboard (MERN + Supabase)

plz change    `SUPABASE_URL`,`SUPABASE_KEY ` manly if changing dotenv doesnt works  it in the backend ->src-> config-> superbase.js 

This project is a **Role-Based Authentication System** built using **React, Express, Supabase (PostgreSQL)** and **JWT**.  
It includes a complete authentication flow with Login, Signup, Forgot Password (OTP-based), and Role-based Dashboard access (Admin/User).

---

## 🚀 Features

### 🧍 User Roles
- **Admin** – Can access **Admin Dashboard** and manage users.
- **User** – Can only access **User Dashboard** and their own profile.
- A normal user **cannot access** the admin panel — if they try, they’ll be redirected to the **Unauthorized page**.

---

### 🔐 Authentication Flow

#### 1. **Signup**
- Validates name, email, and password.
- Prevents duplicate email registration.
- Password is hashed before saving to the database.

#### 2. **Login**
- Validates email and password.
- On success → generates a JWT token.
- Invalid credentials → proper error message.

#### 3. **Forgot Password**
- User enters email.
- If **email does not exist** → response: `"User with this email does not exist"`.
- If **email exists** → a **6-digit OTP** is generated and displayed **on frontend** (no email sending, as per task instructions).
- OTP expires in **10 minutes**.
- On success → user is redirected to the **Reset Password** page.

#### 4. **Reset Password**
- User enters OTP and new password.
- Validates OTP and expiry.
- If valid → password updated in Supabase.
- If invalid → shows `"Invalid or expired OTP"` message.

---

### 🧭 Dashboard Rules

| Role | Access |
|------|--------|
| **User** | Dashboard, Profile Page |
| **Admin** | Admin Panel + All Users |
| **Unauthorized** | Redirected to Unauthorized Page |

If there are **no users or data**, the dashboard will show:  
> “No data available.”

---

## 🧩 Tech Stack

**Frontend:**
- React.js (Vite or CRA)
- React Router DOM
- Axios for API calls
- Tailwind CSS for UI

**Backend:**
- Node.js + Express.js
- Supabase (PostgreSQL)
- bcrypt for password hashing
- JSON Web Tokens (JWT)
- CORS enabled

---

## ⚙️ Setup Instructions

### 🪛 1. Clone the repository
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

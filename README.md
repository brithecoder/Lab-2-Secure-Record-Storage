# Note-Taker API 📝

A secure, RESTful API built with Node.js, Express, and MongoDB. This application allows users to register, log in, and manage their own private notes using JSON Web Tokens (JWT) for authentication.
## 🚀 Features

**User Authentication:** Secure signup and login using JWT.
**Protected Routes:** Only authenticated users can access note-related endpoints.
**Ownership Authorization:** Users can only view, edit, or delete notes that they created.
**Full CRUD:** Support for Creating, Reading, Updating, and Deleting notes.
## 🛠️ Tech Stack

**Backend:** Node.js, Express.js
**Database:** MongoDB with Mongoose 
**ODMAuthentication:** JSON Web Tokens (JWT) & Bcrypt
**Testing:** Thunder Client / Postman📡

### 📡 API Endpoints

#### User Routes
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/api/users` | Register a new user |
| **POST** | `/api/users/login` | Login and receive a Bearer Token |

#### Note Routes (Requires Auth)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/notes` | Get all notes for the logged-in user |
| **POST** | `/api/notes` | Create a new note |
| **DELETE** | `/api/notes/:id` | Delete a specific note by ID |

---

### 🔑 Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-link>
   ```

**Install dependencies:**
```Bash
npm install
```
**Environment Variables:**Create a .env file in the root directoryand add your MongoDB URI and JWT Secret:
```Plaintext
MONGO_URI=mongodb://127.0.0.1:27017/note_db
JWT_SECRET=your_secret_key
```
**Start the server:**
```Bash
 npm run dev
 ```
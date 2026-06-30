# BOOK-STORE-API

# 📚 Book Store API

A RESTful Book Store API built with **Node.js**, **Express.js**, and **MongoDB**. This project provides CRUD operations for managing books and follows a clean project structure with proper error handling.

## 🚀 Features

- ➕ Add a new book
- 📖 Get all books
- 🔍 Get a single book by ID
- ✏️ Update book details
- ❌ Delete a book
- 🛡️ Centralized error handling
- 🌐 MongoDB Atlas integration
- ⚡ Express.js REST API
- 📦 Environment variable support using dotenv

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- Nodemon

---

## 📂 Project Structure

```
BOOK-STORE-API/
│
├── config/
│   └── db.js
│
├── controller/
│   └── bookController.js
│
├── middleware/
│   └── HttpError.js
│
├── model/
│   └── bookModel.js
│
├── route/
│   └── bookRouter.js
│
├── .env
├── app.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/dharmik9106/BOOK-STORE-API.git
```

### 2. Go to Project Folder

```bash
cd "BOOK-STORE API"
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Create a `.env` File

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string
```

---

## ▶️ Run the Project

Development Mode

```bash
npm run dev
```

Production Mode

```bash
npm start
```

---

## 📌 API Endpoints

### Get All Books

```http
GET /book
```

---

### Get Book By ID

```http
GET /book/:id
```

---

### Add Book

```http
POST /book
```

Request Body

```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "price": 499
}
```

---

### Update Book

```http
PUT /book/:id
```

Request Body

```json
{
  "title": "Atomic Habits Updated",
  "author": "James Clear",
  "price": 599
}
```

---

### Delete Book

```http
DELETE /book/:id
```

---

## 📷 Testing

You can test the API using:

- Postman
- Thunder Client
- Insomnia

---

## 📄 Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Server Port |
| MONGO_URI | MongoDB Atlas Connection String |

---

## 👨‍💻 Author

**Dharmik Ahir**

- GitHub: https://github.com/dharmik9106

---

## ⭐ Support

If you found this project helpful, please give it a ⭐ on GitHub.



## 📜 License

This project is licensed under the MIT License.

<img width="1902" height="1010" alt="Screenshot 2026-06-30 173325" src="https://github.com/user-attachments/assets/1f68109b-3efc-4f08-83dc-d0eae1f32cb0" />
<img width="1920" height="1020" alt="Screenshot 2026-06-30 173303" src="https://github.com/user-attachments/assets/b48d14d5-e7f8-48ef-a37e-2c3e69d338ca" />
<img width="1920" height="1020" alt="Screenshot 2026-06-30 174758" src="https://github.com/user-attachments/assets/9fae7b06-f5d3-4522-b918-b5dbb29a5d3e" />
<img width="1920" height="1020" alt="Screenshot 2026-06-30 174810" src="https://github.com/user-attachments/assets/5448aabf-ee2d-46e7-b314-5ad341fa75cd" />
<img width="1920" height="1020" alt="Screenshot 2026-06-30 174833" src="https://github.com/user-attachments/assets/66e56a3e-82c1-4ae3-946f-a7fa7b75844d" />

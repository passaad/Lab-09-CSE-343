## API Documentation

### 1. Get all books
- **Method:** GET
- **Endpoint:** `/books`
- **Response:** `200 OK` with a list of all books

### 2. Get a book by ID
- **Method:** GET
- **Endpoint:** `/books/:id`
- **Response:** `200 OK` with the book, or `404` if not found, or `400` if the ID is invalid

### 3. Add a new book
- **Method:** POST
- **Endpoint:** `/books`
- **Body:**
```json
{
  "title": "Node.js Basics",
  "author": "Philo",
  "year": 2021
}
```
- **Response:** `201 Created` with the new book, or `400` if title or author is missing

### 4. Delete a book
- **Method:** DELETE
- **Endpoint:** `/books/:id`
- **Response:** `200 OK` with "Book deleted", or `404` if not found, or `400` if the ID is invalid
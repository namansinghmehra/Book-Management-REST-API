# Book Management REST API

## Description
A simple RESTful API built with Node.js and Express to manage a list of books stored in memory. Supports CRUD operations through HTTP endpoints.

## Features
- Get all books (GET /books)
- Add a new book (POST /books)
- Update a book by ID (PUT /books/:id)
- Delete a book by ID (DELETE /books/:id)

## Installation
1. Ensure Node.js is installed.
2. Initialize the project:
3. Install Express:
4. Save the API code in a file named `server.js`.

## Usage
Start the server by running:
Access the API via `http://localhost:3000/books` using Postman, curl, or similar tools.

## Notes
- Data is stored in memory and resets on server restart.
- Basic validation for book title and author is included.


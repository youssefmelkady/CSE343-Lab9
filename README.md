# CSE343 Lab 9 – Course Management API (Udemy style)

**Name:** Youssef Mohamed Elkady  **ID:** 2201500
**Course:** CSE343 Web Development – Ain Shams University, Faculty of Engineering

A backend for managing courses, built with **Express.js**, **MongoDB** (through **Mongoose**) and **Express Router**.
Unlike Lab 8, the data is saved in a database, so it stays after the server restarts.

## Project structure

```
CSE343-Lab9/
├── server.js              # Express app, MongoDB connection, mounts the router
├── routes/
│   └── courseRouter.js    # all /api/courses endpoints (CRUD)
├── models/
│   └── Course.js          # Mongoose schema + model
├── .env.example           # example environment variables
├── package.json
└── README.md              # this file (API documentation)
```

## Run it

1. Install packages:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and put your MongoDB connection string:
   ```
   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/udemyDB
   PORT=3000
   ```
   (A local MongoDB works too: `mongodb://127.0.0.1:27017/udemyDB`)
3. Start the server:
   ```bash
   npm start
   ```
   Output:
   ```
   Successful Connection to MongoDB
   Server running on http://localhost:3000
   ```

---

# API Documentation

- **Base URL:** `http://localhost:3000/api/courses`
- **Format:** JSON (send `Content-Type: application/json` with a body)

## Endpoint summary

| # | Method | Path | Description | Mongoose function |
|---|--------|------|-------------|-------------------|
| 1 | POST | `/api/courses` | Create a course | `Course.create()` |
| 2 | GET | `/api/courses` | Get all courses (filter with `?category=`) | `Course.find()` |
| 3 | GET | `/api/courses/:id` | Get one course | `Course.findById()` |
| 4 | PUT | `/api/courses/:id` | Update a course | `Course.updateOne()` |
| 5 | PATCH | `/api/courses/:id/enroll` | Add one enrolled student | `Course.updateOne()` with `$inc` |
| 6 | DELETE | `/api/courses/:id` | Delete a course | `Course.deleteOne()` |

## Course schema

| Field | Type | Required | Default / rule |
|-------|------|----------|----------------|
| `title` | String | yes | trimmed |
| `description` | String | yes | |
| `instructor` | String | yes | instructor name |
| `price` | Number | yes | min 0 |
| `category` | String | yes | e.g. Web Development, Design, Marketing |
| `enrolledStudents` | Number | no | default 0, min 0 |
| `_id`, `createdAt`, `updatedAt` | — | auto | added by MongoDB / Mongoose |

## Status codes

| Code | Meaning |
|------|---------|
| 200 OK | Request succeeded |
| 201 Created | Course created |
| 400 Bad Request | Validation failed (missing field, negative price) or invalid id format |
| 404 Not Found | No course with this id, or unknown route |
| 500 Server Error | Database error |

Errors are returned as `{ "message": "..." }`.

---

### 1. POST `/api/courses`
Create a new course.

**Body**
```json
{
  "title": "The Complete Node.js Course",
  "description": "Build REST APIs with Node, Express and MongoDB",
  "instructor": "Ahmed Samir",
  "price": 499,
  "category": "Web Development"
}
```

**Response `201`**
```json
{
  "_id": "6b2118367b121ac3395b1848",
  "title": "The Complete Node.js Course",
  "description": "Build REST APIs with Node, Express and MongoDB",
  "instructor": "Ahmed Samir",
  "price": 499,
  "category": "Web Development",
  "enrolledStudents": 0,
  "createdAt": "2026-12-15T10:37:10.585Z",
  "updatedAt": "2026-12-15T10:37:10.585Z",
  "__v": 0
}
```

**Response `400`** (missing fields)
```json
{ "message": "Course validation failed: category: Path `category` is required., ..." }
```

### 2. GET `/api/courses`
Returns all courses. Optional filter: `?category=Web%20Development`.

**Response `200`** – array of courses.

### 3. GET `/api/courses/:id`
**Response `200`** – the course.
**`400`** – `{ "message": "Invalid course id" }` (id is not a valid MongoDB id)
**`404`** – `{ "message": "Course not found" }`

### 4. PUT `/api/courses/:id`
Update any of the fields. Schema rules are checked (`runValidators`).

**Body** (any fields)
```json
{ "price": 449, "description": "Build REST APIs with Node, Express, Mongoose and MongoDB" }
```

**Response `200`**
```json
{
  "message": "Course updated successfully",
  "result": { "acknowledged": true, "modifiedCount": 1, "upsertedId": null, "upsertedCount": 0, "matchedCount": 1 }
}
```
**`400`** – invalid id or invalid value. **`404`** – course not found.

### 5. PATCH `/api/courses/:id/enroll`
Adds 1 to `enrolledStudents`. No body.

**Response `200`**
```json
{ "message": "Student enrolled successfully", "result": { "matchedCount": 1, "modifiedCount": 1, "...": "..." } }
```
**`400`** – invalid id. **`404`** – course not found.

### 6. DELETE `/api/courses/:id`
**Response `200`**
```json
{ "message": "Course deleted successfully", "result": { "acknowledged": true, "deletedCount": 1 } }
```
**`400`** – invalid id. **`404`** – course not found.

---

## Example with curl

```bash
curl -X POST http://localhost:3000/api/courses -H "Content-Type: application/json" \
     -d '{"title":"UI/UX Design Basics","description":"Learn Figma","instructor":"Mona Adel","price":299,"category":"Design"}'

curl http://localhost:3000/api/courses
curl -X PATCH http://localhost:3000/api/courses/<id>/enroll
curl -X DELETE http://localhost:3000/api/courses/<id>
```

## Screenshots

Testing screenshots (code, server, and every endpoint called with sample data) are in the [`screenshots/`](screenshots) folder.

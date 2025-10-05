A complete Task Management System built with the MEAN stack —
MongoDB, Express, Angular, and Node.js.

This project contains two main parts:

 API (Backend) — REST API built using Node.js, Express, and Mongoose.

Frontend (Angular) — A modern Angular application that consumes the API and provides a user-friendly task management interface with optional real-time updates.

 Overview

Users can:

Register and log in (JWT authentication)

Create, view, edit, and delete tasks

Filter tasks (All, Pending, Completed)

View real-time updates when any task changes (optional via Socket.io)

TECHNOLOGIES USED
Layer	Technology
Frontend	Angular 13+
Backend	Node.js, Express
Database	MongoDB / MongoDB Atlas
Authentication	JWT
Real-Time (optional)	Socket.io

Backend — TaskManagement API

Simple Task management REST API built with Node.js, Express, and Mongoose.

Requirements

Node.js v14+

npm or yarn

MongoDB (local or Atlas)

Quick Start
1.Install dependencies
npm install

2.Create a .env file in the project root:
MONGO_URI=mongodb://localhost:27017/taskdb
PORT=5000
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d

3.Start the server
node server.js


You should see:

MongoDB Connected...
Server running on port 5000

 Scripts
Command	Description
node server.js	Start the server
npm run dev (optional)	Start with nodemon (auto-restart)


All routes are prefixed with /api.

Auth
Method	Endpoint	Description
POST	/api/auth/register	Register new user ({ username, email, password })
POST	/api/auth/login	Login existing user ({ email, password })
Tasks (Protected)

Include Authorization: Bearer <token> header.

Method	Endpoint	Description
GET	/api/tasks	List all tasks
POST	/api/tasks	Create a new task
GET	/api/tasks/:id	Get a single task
PUT	/api/tasks/:id	Update task (title, description, status)
DELETE	/api/tasks/:id	Delete task

 Project Structure
api/
  controllers/
    authController.js
    taskController.js
  middleware/
    auth.js
  models/
    Task.js
    User.js
  routes/
    authRoutes.js
    taskRoutes.js
server.js
package.json

Real-Time Updates (Bonus)

Real-time task synchronization is implemented via Socket.io.



Troubleshooting (Backend)
Issue	Cause	Fix
Task.findByIdAndRemove is not a function	Imported Task incorrectly	Check api/models/Task.js exports mongoose.model()
JWT “Unauthorized”	Missing or invalid token	Add Authorization: Bearer <token> header
CORS error	Missing middleware	Add app.use(cors())
/socket.io 404	Used app.listen() instead of server.listen()	Change to server.listen()

Frontend — Task Management (Angular)

This is the Angular frontend for the Task Management application.

Requirements

Node.js v18+ (or compatible LTS)

npm

 Setup & Run
1.Install dependencies
npm install

2.Start the development server
npm start


Then open: http://localhost:4200


Or simply use CMD:
npm start
Build for Production
npm run build


The output will be generated in the dist/ directory.

API Connection

The Angular app connects to the backend API at:

http://localhost:5000

Important Endpoints:
Method	Endpoint	Description
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user, returns JWT
GET	/api/tasks	Get all tasks
POST	/api/tasks	Create new task
PUT	/api/tasks/:id	Update task
DELETE	/api/tasks/:id	Delete task


Authentication Header Details

The frontend automatically adds:

x-auth-token: <token>


via an interceptor in:

src/app/core/interceptors/auth.interceptor.ts

 Frontend Update Flow

TaskService calls backend endpoint (PUT /api/tasks/:id)

Backend updates task and emits real-time event (taskUpdated)

Angular listens via SocketService and updates the task list instantly.

Testing

Run unit tests (if configured):

npm test
Fork the repo

Create a feature branch

Run tests and lint

Submit a Pull Request

 Project Summary
Module	Description
Auth	Handles registration and login
Tasks	CRUD operations with filtering
Real-Time (Bonus)	Live updates using Socket.io
Security	JWT authentication & middleware
UI	Responsive Angular interface

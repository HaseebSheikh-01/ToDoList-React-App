# ToDo List Application

A full-stack todo list application built with React, Node.js, and MySQL. Features user authentication, personal todo management, and an admin dashboard.

## 🚀 Features

- **User Authentication**: Register, login, and logout functionality
- **Personal Todo Management**: Create, read, update, and delete todos
- **Admin Dashboard**: View all users and their todos (read-only)
- **JWT Authentication**: Secure token-based authentication
- **MySQL Database**: Persistent data storage
- **Responsive Design**: Modern UI with Tailwind CSS

## 🛠️ Tech Stack

### Frontend

- React 19 with TypeScript
- Vite for build tooling
- React Router for navigation
- Tailwind CSS for styling
- Axios for API calls
- React Context for state management

### Backend

- Node.js with Express.js
- MySQL database
- JWT for authentication
- bcryptjs for password hashing
- CORS enabled

## 📋 Prerequisites

- Node.js (v18 or higher)
- MySQL Server
- Git

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/HaseebSheikh-01/ToDoList-React-App.git
cd ToDoList-React-App
```

### 2. Database Setup

1. Create a MySQL database named `to-do-list-db`
2. Update database configuration in `server/config/database.js` if needed

### 3. Backend Setup

```bash
cd server
npm install
npm run setup-db
npm run dev
```

The backend will start on `http://localhost:3001`

### 4. Frontend Setup

```bash
# In a new terminal, from the root directory
npm install
npm run dev
```

The frontend will start on `http://localhost:5174`

## 🔧 Configuration

### Database Configuration

Edit `server/config/database.js`:

```javascript
const dbConfig = {
  host: "localhost",
  user: "root",
  password: "", // Your MySQL password
  database: "to-do-list-db",
};
```

### Default Admin User

The setup script creates a default admin user:

- **Email**: admin@example.com
- **Password**: Admin@123

## 📚 API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Todos

- `GET /api/todos` - Get user's todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

### Admin

- `GET /api/admin/users` - Get all users (admin only)
- `GET /api/admin/todos` - Get all todos (admin only)
- `GET /api/admin/stats` - Get application statistics (admin only)

## 🏗️ Project Structure

```
toDoList/
├── src/                    # Frontend source code
│   ├── components/         # React components
│   ├── context/           # React context providers
│   └── types.ts           # TypeScript type definitions
├── server/                # Backend source code
│   ├── config/            # Configuration files
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Express middleware
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   └── setupDatabase.js   # Database setup script
├── package.json           # Frontend dependencies
└── server/package.json    # Backend dependencies
```

## 🔐 Authentication Flow

1. User registers/logs in
2. JWT token is generated and stored in localStorage
3. Token is sent with each API request
4. Protected routes check for valid token
5. Admin routes require admin role

## 🎨 UI Features

- **Clean Design**: Modern, responsive interface
- **User Dashboard**: Personal todo management
- **Admin Dashboard**: Overview of all users and todos
- **Status Management**: Track todo progress
- **Real-time Updates**: Immediate UI feedback

## 🚀 Deployment

### Backend Deployment

1. Set up a MySQL database
2. Configure environment variables
3. Deploy to your preferred hosting service

### Frontend Deployment

1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Haseeb Sheikh**

- GitHub: [@HaseebSheikh-01](https://github.com/HaseebSheikh-01)

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Express.js team for the web framework
- MySQL team for the database system

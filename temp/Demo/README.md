# 🚀 React MySQL Integration Demo

A full-stack web application demonstrating seamless integration between React frontend and MySQL database through an Express.js backend. Users can submit their information through a beautiful form interface and view all registered users in a dynamic list.

## ✨ Features

- 📝 **User Registration Form** - Clean and intuitive form to submit user details
- 👥 **User Management** - View all registered users in a responsive list
- ✅ **Success Feedback** - Confirmation page after successful submission
- 🔄 **Real-time Updates** - Instant database synchronization
- 🎨 **Modern UI** - Styled with custom CSS for a polished look
- 🛡️ **Error Handling** - Graceful error management and user feedback

## 🏗️ Architecture

```mermaid
graph TB
    subgraph "Frontend - React"
        A[Form Component] -->|Submit Data| B[Axios HTTP Client]
        C[Users Component] -->|Fetch Data| B
        D[Success Component]
        B -->|Navigate| D
    end
    
    subgraph "Backend - Express.js"
        E[REST API Server<br/>Port 3001]
        F[POST /api/users]
        G[GET /api/users]
        E --> F
        E --> G
    end
    
    subgraph "Database - MySQL"
        H[(react_mysql DB)]
        I[users Table]
        H --> I
    end
    
    B <-->|HTTP Requests| E
    F -->|INSERT| I
    G -->|SELECT| I
    
    style A fill:#61dafb,stroke:#333,stroke-width:2px
    style C fill:#61dafb,stroke:#333,stroke-width:2px
    style D fill:#61dafb,stroke:#333,stroke-width:2px
    style E fill:#68a063,stroke:#333,stroke-width:2px
    style H fill:#00758f,stroke:#333,stroke-width:2px
```

## 🔄 Data Flow

```mermaid
sequenceDiagram
    participant User
    participant React Frontend
    participant Express Backend
    participant MySQL Database
    
    User->>React Frontend: Fill Form (Name, Email, USN)
    User->>React Frontend: Click Submit
    React Frontend->>Express Backend: POST /api/users
    Express Backend->>MySQL Database: INSERT INTO users
    MySQL Database-->>Express Backend: Success
    Express Backend-->>React Frontend: 200 OK
    React Frontend->>User: Redirect to Success Page
    
    User->>React Frontend: Navigate to Users List
    React Frontend->>Express Backend: GET /api/users
    Express Backend->>MySQL Database: SELECT * FROM users
    MySQL Database-->>Express Backend: Return All Users
    Express Backend-->>React Frontend: JSON Array
    React Frontend->>User: Display Users List
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library for building interactive interfaces
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API requests
- **CSS3** - Custom styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MySQL2** - MySQL database driver
- **CORS** - Cross-origin resource sharing
- **Body Parser** - Request body parsing middleware

### Database
- **MySQL** - Relational database management system

## 📂 Project Structure

```
Demo/
├── 📄 setup_database.sql          # Database initialization script
├── 📄 SETUP_GUIDE.md              # Detailed setup instructions
├── 📄 README.md                   # This file
├── 📁 client/                     # React frontend
│   ├── 📄 package.json
│   ├── 📄 vite.config.js
│   ├── 📁 src/
│   │   ├── 📄 App.jsx             # Main app component with routing
│   │   ├── 📄 main.jsx            # React entry point
│   │   ├── 📁 components/
│   │   │   ├── 📄 Form.jsx        # User registration form
│   │   │   ├── 📄 Success.jsx     # Success confirmation page
│   │   │   └── 📄 Users.jsx       # Users list display
│   │   └── 📁 styles/
│   │       ├── 📄 Form.css
│   │       ├── 📄 Success.css
│   │       └── 📄 Users.css
│   └── 📁 public/
└── 📁 server/                     # Express backend
    ├── 📄 package.json
    └── 📄 server.js               # API server and database connection
```

## 🚦 How It Works

### 1. **User Submits Form**
   - User fills out the form with Name, Email, and USN
   - Form validation ensures all fields are completed
   - On submit, React sends a POST request to the backend

### 2. **Backend Processes Request**
   - Express server receives the data at `/api/users` endpoint
   - Validates database connection status
   - Executes SQL INSERT query with prepared statements (prevents SQL injection)
   - Returns success/error response

### 3. **Database Storage**
   - MySQL stores user data in the `users` table
   - Auto-increments the primary key ID
   - Maintains data integrity and relationships

### 4. **Viewing Users**
   - Users component sends GET request to `/api/users`
   - Backend queries all records from database
   - Frontend receives and displays the data in a formatted list

### 5. **Success Feedback**
   - After successful submission, user is redirected to success page
   - Provides confirmation and navigation options
   - Can navigate back to form or view all users

## 🎯 API Endpoints

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| `POST` | `/api/users` | Create new user | `{name, email, usn}` | `{success: true, result}` |
| `GET` | `/api/users` | Get all users | None | `[{id, name, email, usn}, ...]` |

## 🗃️ Database Schema

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  usn VARCHAR(255)
);
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Installation

1. **Clone and Navigate**
   ```bash
   cd Demo
   ```

2. **Setup Database**
   - Open MySQL Workbench
   - Run the queries in `setup_database.sql`
   - Update MySQL password in `server/server.js` (line 19) if needed

3. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   npm start
   ```
   Server runs on `http://localhost:3001`

4. **Install Frontend Dependencies** (in a new terminal)
   ```bash
   cd client
   npm install
   npm run dev
   ```
   Client runs on `http://localhost:5173`

5. **Access the Application**
   - Open browser to `http://localhost:5173`
   - Fill the form and submit
   - View registered users

## 🔐 Configuration

Update database credentials in `server/server.js`:

```javascript
db = mysql2.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'your_mysql_password',  // Update this
  database: 'react_mysql'
});
```

## 🎨 Features Breakdown

### Form Component
- Input validation
- Error handling
- Loading states
- Clean user experience
- Navigation to users list

### Users Component
- Displays all registered users
- Responsive table/list view
- Database connection status
- Add new user button

### Success Component
- Confirmation message
- Navigation options
- User-friendly interface

## 🔧 Development

### Start Development Servers

**Backend:**
```bash
cd server
npm start
```

**Frontend:**
```bash
cd client
npm run dev
```

### Build for Production

```bash
cd client
npm run build
```

## 📝 Notes

- Ensure MySQL server is running before starting the backend
- Backend automatically attempts to reconnect on connection loss
- CORS is enabled for cross-origin requests
- Uses prepared statements to prevent SQL injection

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available for educational purposes.

---

**Made with ❤️ using React, Express, and MySQL**

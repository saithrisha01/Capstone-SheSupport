# SheSupport – Women's Empowerment and Support Portal

## About the Project

SheSupport is a Women’s Empowerment and Support Portal developed using the MERN Stack. The main aim of this project is to provide women with easy access to information about their rights, government schemes, emergency helplines, and support organizations.

The portal allows visitors to explore useful information without creating an account, while administrators can securely manage the resources.

## Objectives

- Spread awareness about women's rights.
- Provide information about government schemes.
- Make emergency helpline numbers easily accessible.
- Connect women with support organizations.
- Provide a user-friendly platform for accessing information.

## Features

### Visitor
- Browse available resources.
- Search for information.
- Filter resources by category.
- View women's rights and awareness information.
- Access government schemes and helpline details.

### Admin
- Secure admin login.
- Add new resources.
- Edit existing resources.
- Delete outdated resources.
- Manage portal information.

## Technologies Used

**Frontend**
- React.js
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Authentication**
- JSON Web Token (JWT)
- bcryptjs

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Postman

## Project Structure

```text
Capstone-SheSupport/
│
├── client/
│   └── Frontend files
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── server.js
│   └── .env
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd Capstone-SheSupport
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Start the Backend Server

```bash
npm run dev
```

### 6. Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

## Future Enhancements

- Multilingual support.
- AI-powered assistance.
- Additional awareness resources.
- Improved accessibility and user experience.

## Project Purpose

This project aims to empower women by providing reliable information, awareness, and support through a single digital platform.

---

**Developed as a MERN Stack Project.**

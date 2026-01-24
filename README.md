* Pawsh - Pet Adoption Platform

* Description
Pawsh is a full-stack MERN (MongoDB, Express, React, Node.js) application designed to simplify the pet adoption process. It serves as a bridge between pets in need of homes and potential adopters, offering a user-friendly interface for browsing pets, submitting adoption requests, and managing platform content.

*Features
- Browse Pets: Explore a diverse list of pets available for adoption with detailed profiles.
- Adoption Requests: Users can easily submit adoption forms for specific pets.
- Admin Dashboard: a dedicated panel for administrators to manage pet listings and review adoption applications.
- Services & Contact: Information about pet services and ways to contact the organization.
- Responsive Design: Built with React to ensure a seamless experience across devices.

* Tech Stack
- Frontend: React.js, React Router, CSS
- Backend: Node.js, Express.js
- Database: MongoDB (Mongoose)
- Image Handling: Static file serving for images

* Getting Started
Follow these steps to set up and run the project locally.

* Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.
- A [MongoDB](https://www.mongodb.com/) database connection string (URI).

* Installation

1. Server Setup
Navigate to the `server` directory, install dependencies, and configure the environment.

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory and add your MongoDB connection string:
```env
mongooseURL=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/pawsh_db
```
*(Replace the URL with your actual MongoDB connection string)*

2. Client Setup
Navigate to the `Client` directory and install dependencies.

```bash
cd ../Client
npm install
```

*Running the Application

 1. Start the Backend Server
In the `server` directory:
```bash
node server.js
```
*The server will start, typically listening on port 4000 (check console output).*

2. Start the Frontend Client
In the `Client` directory:
```bash
npm start
```
This will run the React app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

* Project Structure

```
pawsh-main/
├── Client/                 # React Frontend
│   ├── public/
│   └── src/
│       ├── Components/     # React Components (AdminPanel, AdoptForm, Pets, etc.)
│       ├── App.js          # Main Component
│       └── ...
└── server/                 # Express Backend
    ├── Controller/         # Request Handlers
    ├── Model/              # Mongoose Database Models
    ├── Routes/             # API Routes (PetRoute, AdoptFormRoute, AdminRoute)
    ├── images/             # Static Image Assets
    └── server.js           # Entry Point
```

* Contributing
Contributions are welcome! Please fork the repository and create a pull request with your changes.

---

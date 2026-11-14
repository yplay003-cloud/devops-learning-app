# DevOps Learning 3-Tier Web Application

A simple 3-tier web application designed to teach DevOps concepts and practices.

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Key Features](#key-features)
3. [Getting Started](#getting-started)
4. [Project Structure](#project-structure)
5. [Technology Stack](#technology-stack)
6. [DevOps Considerations](#devops-considerations)
7. [Running Tests](#running-tests)
8. [Contributing](#contributing)

## Architecture Overview

This application demonstrates a clean 3-tier architecture:

1. **Presentation Tier** - Static HTML/CSS/JavaScript frontend served directly from the filesystem
2. **Business Logic Tier** - Node.js/Express backend API handling HTTP requests and responses
3. **Data Tier** - SQLite database for persistent data storage

## Key Features

- Full CRUD operations for tasks (Create, Read, Update, Delete)
- Responsive and mobile-friendly UI
- RESTful API endpoints
- Health monitoring endpoint
- Graceful shutdown handling
- Error handling and validation

## Getting Started

### Prerequisites

- Node.js (v16+) installed on your system
- npm (comes with Node.js)
- SQLite (comes bundled with Node.js)

### Installation

1. **Clone the project**
   ```bash
   git clone <repository-url>
   cd devops-learning-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Initialize the database**
   ```bash
   npm run init-db
   ```

4. **Start the application**
   ```bash
   npm start
   ```

   The application will be available at `http://localhost:3000`

### Development Mode

For hot-reloading during development:

```bash
npm run dev
```

This will start the server with nodemon for automatic restarts on code changes.

## Project Structure

```
devops-learning-app/
├── client/
│   ├── index.html          # Main HTML page
│   ├── styles.css          # Styling
│   └── app.js              # Frontend JavaScript
├── server/
│   ├── index.js           # Main server file with API routes
│   ├── routes.js          # API routes (modular)
│   └── models/task.js      # Task model
├── scripts/               # Initialization scripts
│   └── init-db.js         # Database setup and sample data
├── package.json           # Project configuration
└── README.md              # This file
```

## Technology Stack

- **Frontend**: HTML5, CSS3, vanilla JavaScript
- **Backend**: Node.js, Express
- **Database**: SQLite
- **Build Tools**: npm
- **Development**: nodemon (dev dependency)

## DevOps Considerations

This project includes several DevOps best practices:

1. **Separation of Concerns**: Clear separation between presentation, logic, and data tiers
2. **API Design**: RESTful API with proper HTTP status codes
3. **Error Handling**: Comprehensive error handling in both frontend and backend
4. **Health Monitoring**: `/api/health` endpoint for monitoring
5. **Graceful Shutdown**: Proper cleanup on SIGINT signals
6. **Environment Configuration**: Uses environment variables for port configuration
7. **Security Headers**: CORS middleware for cross-origin requests
8. **Input Validation**: Basic validation for required fields

## Running Tests

To explore testing concepts (add your test framework):

```bash
# Example test structure
# Tests should be added in a 'tests/' directory
npm add vitest @vitest/ui -D
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes thoroughly
5. Submit a pull request

## Project Goals

This application serves as a learning tool for:

- Understanding 3-tier architecture
- Building RESTful APIs
- Frontend-backend integration
- Basic DevOps practices
- Project initialization and setup

## Learning Outcomes

By working with this project, you should learn:

- How to structure a multi-tier application
- Basic API development with Node.js/Express
- Frontend-backend communication
- Database integration with SQLite
- Project initialization scripts
- Development vs. production environments
- Basic testing concepts

## License

MIT License. Feel free to use this project for educational purposes.

---

*Note: This is a learning project and is not intended for production use.*

## Attribution

This application was generated with Claude Code
🤖 Generated with [Claude Code](https://claude.com/claude-code)
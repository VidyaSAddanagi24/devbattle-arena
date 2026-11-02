# ⚔️ DevBattle Arena

### Real-Time 1v1 Competitive Coding Platform

DevBattle Arena is a web-based competitive coding platform designed to let developers challenge each other in real-time one-on-one coding battles. Users can compete, solve coding problems, track their performance, and improve their problem-solving skills in a competitive environment.

<sub>🚧 Project Status: Work in Progress</sub>

---

## 🎯 Project Overview

DevBattle Arena aims to bring the excitement of competitive programming into a real-time multiplayer environment.

The platform focuses on:
- Real-time one-on-one coding competitions.
- Live matchmaking and private coding rooms.
- Synchronized battle timers.
- Code execution and result evaluation.
- Leaderboards and competitive ratings.

## ✨ Key Features

- **User Authentication:** Secure user registration and login.
- **Real-Time Matchmaking:** Connect users for one-on-one coding battles.
- **Private Rooms:** Create or join private coding sessions.
- **Live Coding Battles:** Participate in competitive programming challenges.
- **Synchronized Timers:** Maintain a consistent time limit for both participants.
- **Code Execution:** Integrate Judge0 for executing submitted code.
- **Leaderboard:** Track competitive performance and rankings.
- **ELO Rating System:** Support skill-based competitive rankings.
- **Anti-Cheat Mechanism:** Heuristic-based detection of potentially suspicious submissions.

*Note: Features are at different stages of development.*

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, TypeScript, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Real-Time Communication | Socket.IO |
| Database | MySQL |
| ORM | Prisma |
| Authentication | JWT, bcryptjs |
| Code Execution | Judge0 CE |
| Validation | Zod |
| Security | Helmet, CORS |
| Icons | Lucide React |

## 🏗️ System Architecture

The application follows a client-server architecture.

1. **Frontend:** React and TypeScript provide the user interface.
2. **Backend:** Node.js and Express.js handle application APIs and business logic.
3. **Real-Time Layer:** Socket.IO manages matchmaking and live battle communication.
4. **Database Layer:** MySQL stores application data, with Prisma ORM for database operations.
5. **Code Execution:** Judge0 CE is used for executing submitted code.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MySQL
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/VidyaSAddanagi/devbattle-arena.git
```

**2. Navigate to the project directory**

```bash
cd devbattle-arena
```

**3. Install dependencies**

Install the dependencies in the frontend and backend directories according to the project structure.

**4. Configure environment variables**

Create the required `.env` files using the provided `.env.example` files.

Add your local database configuration, authentication secrets, and Judge0 configuration.

**5. Set up the database**

Configure MySQL and run the appropriate Prisma migration commands for your project.

**6. Start the application**

Run the frontend and backend development servers using the scripts defined in their respective `package.json` files.

## 📌 Current Development Status

DevBattle Arena is actively under development.

The project is being developed with a focus on:

- Frontend interface and user experience.
- Backend API integration.
- Real-time communication using Socket.IO.
- Database management with Prisma and MySQL.
- Integration of code execution through Judge0.
- Competitive matchmaking and rating functionality.

## 🔮 Future Enhancements

- Support for additional programming languages.
- More coding problem categories and difficulty levels.
- Improved matchmaking based on user ratings.
- Detailed performance analytics.
- Enhanced code editor experience.
- Expanded anti-cheat mechanisms.

## 👩‍💻 Developer

**Vidya S Addanagi**

Computer Science and Engineering Student  
BMS Institute of Technology and Management

- GitHub: [VidyaSAddanagi24](https://github.com/VidyaSAddanagi24)

---

⭐ If you find this project interesting, consider giving the repository a star!

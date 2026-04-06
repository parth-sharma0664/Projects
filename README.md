# StudyOS 📚

A modern, highly-polished productivity and study management application designed to keep you focused, organized, and motivated. Built with an immersive glassmorphism UI, StudyOS aims to feel like a premium operating system exclusively for your studies.

## 🌟 Features

- **Dashboard**: Get an overview of today's tasks and your current subjects.
- **Calendar Planning**: A full monthly calendar grid. Click any day to see its agenda and assign tasks to future dates.
- **Auto-Reschedule**: Missed a task yesterday? StudyOS automatically moves incomplete past tasks to "Today".
- **Focus Mode**: An immersive, full-screen, distraction-free environment that extracts your single most urgent task and pairs it with a Pomodoro timer.
- **Analytics Hub**: 
  - Track **Daily Goals** and hit your targets.
  - View subject distribution via beautifully animated pie charts.
  - Track your consistency on a 90-day GitHub-style activity **Heatmap**.
  - Unlock milestone **Trophies** based on your performance.
- **Dual Timer**: Choose between a structured 25-minute **Pomodoro** countdown or an open-ended **Stopwatch**.
- **Data Privacy**: 100% offline data retention using LocalStorage. No account required.

## 🛠️ Tech Stack

- **React Engine**: Hooks, Context API
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **Build Tool**: Vite

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/StudyOS.git
   ```
2. Navigate into the directory:
   ```bash
   cd StudyOS
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server:
```bash
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) in your browser to start studying!

## 📂 Project Structure

```
StudyOS/
├── src/
│   ├── components/       # UI Components (Sidebar, TopBar, Views, Timer, etc.)
│   ├── context/          # Global State Management (StudyContext)
│   ├── App.jsx           # Main Application Layout & Navigation Routing
│   ├── index.css         # Global Styles & Tailwind Config
│   └── main.jsx          # React Mounting Entry
├── public/               # Static assets
└── package.json          # Project Dependencies
```

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

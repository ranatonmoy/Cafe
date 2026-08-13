# 🐾 SilliCat Cafe

Welcome to **SilliCat Cafe**, a full-stack web application for managing and exploring a feline-themed cafe experience!

---

## 🚀 Tech Stack

### **Frontend**
- **React 19** with **Vite**
- **Tailwind CSS v4** for styling
- **Lucide React** for icons
- **Canvas Confetti** for interactive visual effects

### **Backend**
- **Node.js** with **Express.js**
- **MySQL2** for database interaction
- **CORS** & **dotenv**

---

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MySQL](https://www.mysql.com/) Database Server

### Installation & Setup

1. **Install all dependencies** (Root, Backend, and Frontend):
   ```bash
   npm run install:all
   ```

2. **Environment Configuration**:
   Set up your MySQL database credentials and environment configuration in `backend/.env`.

3. **Run Development Mode**:
   Start both backend and frontend servers simultaneously using `concurrently`:
   ```bash
   npm run dev
   ```

   - **Frontend UI**: Runs on `http://localhost:5173`
   - **Backend API**: Runs on `http://localhost:5000`

---

## 📁 Project Structure

```text
Cafe/
├── backend/          # Express REST API & Database Models
├── frontend/         # React application built with Vite & Tailwind CSS
├── package.json      # Monorepo scripts & dependencies
└── README.md         # Project documentation
```

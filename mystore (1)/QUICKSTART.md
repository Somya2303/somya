# MyStore - Quick Start Guide

## 🚀 Quick Setup (3 Steps)

### Step 1: Install Dependencies
```bash
npm run install-all
```
Or manually:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### Step 2: Configure MongoDB
Edit the `.env` file and add your MongoDB Atlas URL:
```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/mystore
```

### Step 3: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Open **http://localhost:3000** in your browser! 🎉

---

For detailed documentation, see [README.md](README.md)

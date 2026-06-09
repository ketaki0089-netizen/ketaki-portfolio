# Ketaki Ubale — Portfolio Website

A full-stack portfolio built with **React.js + Vite**, **Node.js + Express**, and **MongoDB**.  
Contact form saves messages to MongoDB and sends email notifications via Gmail.

---

## 🚀 Tech Stack

| Layer     | Tech                                         |
|-----------|----------------------------------------------|
| Frontend  | React 18, Vite, Framer Motion, Space Grotesk |
| Backend   | Node.js, Express.js, Mongoose                |
| Database  | MongoDB Atlas                                |
| Email     | Nodemailer (Gmail SMTP)                      |
| Deploy    | Vercel (frontend + serverless backend)       |

---

## 📁 Project Structure

```
ketaki-portfolio/
├── frontend/          ← React + Vite app
│   ├── src/
│   │   ├── components/
│   │   │   ├── Nav.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Cursor.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/           ← Node.js + Express API
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contact.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── vercel.json
└── README.md
```

---

## 🛠️ Local Development

### 1. Install dependencies

```bash
# Install root deps
npm install

# Install frontend deps
cd frontend && npm install

# Install backend deps
cd ../backend && npm install
```

### 2. Configure environment variables

**Backend** — create `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASS@cluster.mongodb.net/portfolio
FRONTEND_URL=http://localhost:5173
EMAIL_USER=ketaki0089@gmail.com
EMAIL_PASS=YOUR_GMAIL_APP_PASSWORD
EMAIL_TO=ketaki0089@gmail.com
```

**Frontend** — create `frontend/.env`:
```
VITE_API_URL=http://localhost:5000
```

### 3. Run both servers

Open two terminals:

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

Open http://localhost:5173

---

## 🌐 Deploy to Vercel

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/ketaki-portfolio.git
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Set **Root Directory** to `/` (leave default)
4. Add these **Environment Variables** in Vercel dashboard:

| Key | Value |
|-----|-------|
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `FRONTEND_URL` | Your Vercel domain (e.g. `https://ketakiubale.vercel.app`) |
| `EMAIL_USER` | `ketaki0089@gmail.com` |
| `EMAIL_PASS` | Your Gmail App Password |
| `EMAIL_TO` | `ketaki0089@gmail.com` |

5. Click **Deploy**!

### Step 3: Get Gmail App Password

1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Security → 2-Step Verification (enable it)
3. Security → App Passwords
4. Create password for "Mail" → "Other (Custom)" → name it "Portfolio"
5. Copy the 16-character password → use as `EMAIL_PASS`

### Step 4: Set up MongoDB Atlas

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create free cluster
3. Database Access → Add user
4. Network Access → Allow from anywhere (`0.0.0.0/0`)
5. Connect → Connect your application → Copy URI
6. Replace `<password>` with your DB user password

---

## 📧 How the Contact Form Works

1. User fills form and clicks "Send Message"
2. Frontend calls `POST /api/contact`
3. Backend validates inputs
4. Message saved to **MongoDB** (`Contact` collection)
5. Email sent to `ketaki0089@gmail.com` via Gmail SMTP
6. Auto-reply sent to the person who messaged
7. User sees success confirmation

---

## 🎨 Customization

- **Colors**: Edit CSS variables in `frontend/src/index.css`
- **Content**: Update data arrays in each component file
- **Email**: Change `EMAIL_TO` in `.env` to your email

---

## 📞 Contact

**Ketaki Ubale** · ketaki0089@gmail.com · +91-7821808856 · Pune, India

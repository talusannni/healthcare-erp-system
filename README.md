# 🏥 Healthcare ERP System

A modular healthcare management system designed to simulate real-world hospital operations including patient management, appointments, billing, pharmacy, lab workflows, and staff management.

---

## ✨ Highlights

- Modular ERP-style architecture (not a simple CRUD app)
- Covers multiple real-world domains:
  - Patients
  - Appointments
  - Billing & Invoices
  - Pharmacy Inventory
  - Lab Workflows
  - Staff Management
- Clean UI inspired by modern SaaS dashboards
- Designed with scalability and system thinking in mind

---

## 📸 Preview

![Alt text](screenshot.PNG)

Recommended:
- Dashboard
- Patients module
- Billing module
- Lab module
- Staff module

---

## 🏗️ System Design Approach

- Modular structure for each domain (patients, billing, lab, etc.)
- Designed for future backend or microservice expansion
- Separation of UI and data logic
- Scalable component-based architecture

---

## ⚙️ Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Lucide Icons

---

## ⚙️ Setup & Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/talusannni/healthcare-erp-system.git
cd healthcare-erp-system
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Install Additional Dependencies

```bash
npm install recharts
npm install lucide-react
```

---

### 4. Start Development Server

```bash
npm run dev
```

---

### 5. Open in Browser

```
http://localhost:3000
```

---

## 🚀 Quick Start

```bash
git clone https://github.com/talusannni/healthcare-erp-system.git && cd healthcare-erp-system && npm install && npm run dev
```

---

## 🧪 Environment Check

```bash
node -v
npm -v
```

---

## 🔄 Clean Install (If Issues Occur)

```bash
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```

### 🪟 Windows Version

```bash
rmdir /s /q node_modules
del package-lock.json
rmdir /s /q .next
npm install
npm run dev
```

---

## ⚠️ Common Fixes

### Tailwind not working?

```bash
npm install -D tailwindcss@3 postcss autoprefixer
```

---

### Port already in use?

```bash
npm run dev -- -p 3001
```

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## 🧹 Lint (Optional)

```bash
npm run lint
```

---

## 📁 Project Structure

```
/app
  /patients
  /appointments
  /billing
  /pharmacy
  /lab
  /staff
/components
```

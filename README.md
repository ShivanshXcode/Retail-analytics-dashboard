# Retail Analytics Dashboard

A modern retail analytics dashboard designed to help businesses monitor sales performance, customer insights, inventory levels, and revenue trends through an interactive web interface.

This application provides business intelligence dashboards with real-time filtering, KPI tracking, and data visualization for retail operations.

---

## Features

- Interactive analytics dashboard
- Sales performance monitoring
- Revenue and profit insights
- Customer analytics
- Inventory overview
- Order tracking
- Date, category, and region filters
- Interactive charts and KPI cards
- MySQL database integration

---

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Radix UI
- Recharts

### Backend

- Node.js
- Express
- TypeScript
- Drizzle ORM

### Database

- MySQL

---

## Project Structure

```
client/
server/
shared/
drizzle/
seed-data.sql
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/retail-analytics-dashboard.git
cd retail-analytics-dashboard
```

### Install Dependencies

```bash
npm install --legacy-peer-deps
```

### Configure Environment Variables

Create a `.env` file.

```env
DATABASE_URL=mysql://root:YOUR_PASSWORD@127.0.0.1:3306/retail_analytics

JWT_SECRET=your_secret

OWNER_OPEN_ID=admin

OAUTH_SERVER_URL=http://localhost:3000

VITE_APP_ID=test
```

### Create Database

```sql
CREATE DATABASE retail_analytics;
```

Run the migration SQL to create the required tables.

Import the sample data using:

```
seed-data.sql
```

### Start Development Server

```bash
npm run dev
```

Application will be available at:

```
http://localhost:3000
```

---

## Dashboard Modules

- Executive KPI Dashboard
- Sales Analytics
- Revenue Trends
- Customer Insights
- Inventory Management
- Order Analytics

---

## Notes

This project demonstrates the implementation of a retail analytics solution using modern web technologies. It includes dashboard visualizations, database integration, and interactive filtering to support business decision-making.

---

## License

This repository is intended for educational and demonstration purposes.
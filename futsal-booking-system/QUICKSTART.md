# Quick Start Guide

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v16+)
- MySQL (v8+)
- Git

### 2. Quick Setup
```bash
# Run the setup script
./setup.sh

# Or manual setup:
npm install
cd server && npm install
cd ../client && npm install
```

### 3. Database Setup
```bash
# Create database
mysql -u root -p -e "CREATE DATABASE futsal_booking;"

# Update server/.env with your credentials
# Then run migrations and seed data
cd server
npm run migrate
npm run seed
```

### 4. Start Development
```bash
# Start both frontend and backend
npm run dev

# Or start separately:
npm run dev:server  # Backend on :5000
npm run dev:client  # Frontend on :3000
```

### 5. Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🔑 Demo Accounts

### Admin
- Email: `admin@futsalbooking.com`
- Password: `admin123`

### User
- Email: `john@example.com`
- Password: `user123`

## 🛠️ Available Scripts

```bash
npm run install:all    # Install all dependencies
npm run dev            # Start both servers
npm run dev:server     # Start backend only
npm run dev:client     # Start frontend only
npm run build:client   # Build for production
npm run setup:db       # Run migrations and seeds
```

## 📱 Features to Test

1. **User Registration/Login**
   - Register new account
   - Login with demo credentials

2. **Court Browsing**
   - View available courts
   - Search and filter

3. **Booking System**
   - Select court and time
   - Create booking
   - View confirmations

4. **Booking Management**
   - View personal bookings
   - Cancel bookings

5. **Admin Features** (admin account)
   - Dashboard with statistics
   - Manage courts
   - View all bookings

## 🔧 Troubleshooting

- **Database Connection**: Check MySQL is running and credentials in .env
- **CORS Issues**: Verify CLIENT_URL in server/.env matches frontend URL
- **Email Issues**: Update SMTP settings in server/.env for notifications

## 📞 Support

For issues or questions, check the main README.md file.

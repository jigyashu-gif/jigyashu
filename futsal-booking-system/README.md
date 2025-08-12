# Futsal Booking System

## Overview
A full-stack web application for booking futsal courts, with admin and user features, built using React, Node.js, Express, and MySQL.

---

## Features

### 1. User Authentication
- **Register:** Create a new user account.
- **Login:** Secure login with JWT.
- **Profile:** View and update user profile.
- **Change Password:** Update password securely.

### 2. Court (Field) Management
- **View Courts:** All users can view available courts.
- **Admin CRUD:** Admins can create, read, update, and delete fields.
- **Field Properties:** Name, location, price, type, description, image, availability.
- **UI:** Card layout, image preview, modals for create/edit.

### 3. Booking System
- **Book Court:** Users can book available courts for specific date/time.
- **My Bookings:** Users can view and cancel their bookings.
- **Admin Bookings:** Admins can view all bookings, confirm or deny requests.
- **Booking Status:** Pending, confirmed, denied, cancelled.

### 4. User Management (Admin)
- **View Users:** Admins can see all users.
- **CRUD:** Admins can create, update, and delete users.
- **Edit Details:** Name, email, role.

### 5. Admin Dashboard
- **Navigation:** Access to user management, field management, and bookings.
- **UI:** Professional, responsive design.

---

## API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password
- `GET /api/auth/admin/users` - List users (admin)
- `PUT /api/auth/admin/users/:id` - Update user (admin)
- `DELETE /api/auth/admin/users/:id` - Delete user (admin)

### Grounds (Fields)
- `GET /api/grounds` - List all fields
- `GET /api/grounds/:id` - Get field by ID
- `POST /api/grounds/admin/grounds` - Create field (admin)
- `PUT /api/grounds/admin/grounds/:id` - Update field (admin)
- `DELETE /api/grounds/admin/grounds/:id` - Delete field (admin)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my-bookings` - User's bookings
- `GET /api/bookings/admin/all` - All bookings (admin)
- `PUT /api/bookings/admin/:id/status` - Update booking status (admin)
- `PATCH /api/bookings/:id/cancel` - Cancel booking

---

## How to Run
1. **Install dependencies:**
   - `npm install` in both `client` and `server` folders
2. **Configure .env:**
   - Set database, JWT, SMTP, and frontend URL
3. **Start backend:**
   - `node server.js` (or `nodemon server.js`)
4. **Start frontend:**
   - `npm run dev` in `client`
5. **Access app:**
   - Frontend: `http://localhost:3001`
   - Backend: `http://localhost:5002`

---

## Coursework Documentation

### Admin Features
- **User Management:** Full CRUD, edit role, delete users
- **Field Management:** Full CRUD, edit all properties, image upload
- **Booking Management:** View all bookings, confirm/deny requests

### User Features
- **Book Courts:** Select date/time, see availability
- **Profile:** Edit details, change password
- **My Bookings:** View, cancel bookings

### UI/UX
- **Professional Design:** Modern, responsive, card layouts, modals
- **Navigation:** Clear navbar, admin/user separation

---

## Technologies Used
- React 18
- Vite
- Node.js (ES modules)
- Express
- MySQL
- Axios
- Bootstrap (for UI)
- JWT
- Express-validator

---

## Contributors
- [Your Name]

---

## License
MIT
# Futsal Booking System

A complete web application for online futsal court booking built with React.js frontend and Node.js backend.

## 🚀 Features

### Frontend (React.js + Vite)
- **User Authentication**: Register, login, profile management
- **Court Browsing**: View available futsal courts with real-time availability
- **Booking System**: Book courts with date/time selection and instant confirmation
- **Booking Management**: View, cancel, and manage personal bookings
- **Responsive Design**: Mobile-friendly interface using modern CSS
- **Real-time Updates**: Live availability checking
- **Toast Notifications**: User-friendly feedback system

### Backend (Node.js + Express.js)
- **RESTful API**: Complete API for all operations
- **JWT Authentication**: Secure user authentication
- **MySQL Database**: Using Sequelize ORM for data management
- **Email Notifications**: Booking confirmations and cancellations
- **Input Validation**: Comprehensive validation and error handling
- **Security Features**: Rate limiting, CORS, helmet security headers
- **Admin Dashboard**: Administrative functions for managing courts and bookings

### Database (MySQL)
- **Users Table**: User management with roles (user/admin)
- **Grounds Table**: Court information and pricing
- **Bookings Table**: Booking records with relationships
- **Proper Indexing**: Optimized for performance

## 🛠️ Technology Stack

### Frontend
- **React.js 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Notification system
- **Date-fns** - Date manipulation
- **CSS3** - Styling with Flexbox/Grid

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM for MySQL
- **MySQL2** - Database driver
- **JWT** - Authentication tokens
- **Bcryptjs** - Password hashing
- **Nodemailer** - Email service
- **Express Validator** - Input validation
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd futsal-booking-system
```

### 2. Backend Setup
```bash
cd server
npm install

# Copy environment file
cp .env.example .env

# Update .env with your database credentials
# DB_NAME=futsal_booking
# DB_USER=root
# DB_PASSWORD=your_mysql_password
# JWT_SECRET=your_jwt_secret
# SMTP_USER=your_email@gmail.com
# SMTP_PASS=your_app_password

# Create database
mysql -u root -p -e "CREATE DATABASE futsal_booking;"

# Run migrations
npm run migrate

# Seed initial data
npm run seed

# Start development server
npm run dev
```

### 3. Frontend Setup
```bash
cd client
npm install

# Start development server
npm run dev
```

### 4. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🔑 Demo Credentials

### Admin Account
- Email: `admin@futsalbooking.com`
- Password: `admin123`

### User Account
- Email: `john@example.com`
- Password: `user123`

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Grounds Endpoints
- `GET /api/grounds` - Get all courts
- `GET /api/grounds/:id` - Get court by ID
- `POST /api/grounds` - Create court (Admin only)
- `PUT /api/grounds/:id` - Update court (Admin only)
- `DELETE /api/grounds/:id` - Delete court (Admin only)

### Bookings Endpoints
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my-bookings` - Get user bookings
- `GET /api/bookings/:id` - Get booking by ID
- `PUT /api/bookings/:id` - Update booking
- `PATCH /api/bookings/:id/cancel` - Cancel booking
- `GET /api/bookings/availability` - Check availability
- `GET /api/bookings` - Get all bookings (Admin only)

### Analytics Endpoints
- `GET /api/analytics/dashboard` - Dashboard statistics (Admin only)
- `GET /api/analytics/analytics` - Detailed analytics (Admin only)
- `GET /api/analytics/revenue` - Revenue summary (Admin only)

## 🏗️ Project Structure

```
futsal-booking-system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── index.css       # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                 # Node.js backend
│   ├── config/             # Configuration files
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Express middleware
│   ├── migrations/         # Database migrations
│   ├── models/             # Sequelize models
│   ├── routes/             # API routes
│   ├── seeders/            # Database seeders
│   ├── utils/              # Utility functions
│   ├── validators/         # Input validators
│   ├── .env                # Environment variables
│   ├── package.json
│   └── server.js           # Entry point
└── README.md
```

## 🎯 Key Features Implementation

### Real-time Availability
- Dynamic slot checking based on existing bookings
- Conflict prevention with database constraints
- Time slot validation (1-4 hour bookings, 6 AM - 11 PM)

### Email Notifications
- Booking confirmation emails
- Cancellation notifications
- SMTP integration with Gmail/other providers

### Security Features
- JWT token-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- Rate limiting and CORS protection
- SQL injection prevention with ORM

### Responsive Design
- Mobile-first CSS approach
- Flexbox and Grid layouts
- Touch-friendly interface
- Progressive enhancement

## 🚀 Deployment

### Backend Deployment
1. Set up MySQL database on production server
2. Update environment variables for production
3. Run migrations: `npm run migrate`
4. Run seeders: `npm run seed`
5. Start with PM2: `pm2 start server.js`

### Frontend Deployment
1. Build for production: `npm run build`
2. Deploy `dist` folder to web server
3. Configure reverse proxy for API calls

## 📈 Future Enhancements

- [ ] Payment gateway integration
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Push notifications
- [ ] Multi-language support
- [ ] Calendar integration
- [ ] Rating and review system
- [ ] Loyalty points system

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact: [your-email@example.com]

## 🔧 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check MySQL is running
   - Verify credentials in `.env`
   - Ensure database exists

2. **SMTP Email Issues**
   - Use Gmail App Password for Gmail
   - Check firewall settings
   - Verify SMTP credentials

3. **CORS Issues**
   - Check CLIENT_URL in backend `.env`
   - Verify proxy settings in `vite.config.js`

4. **Build Issues**
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility
   - Verify all dependencies are installed

---

Built with ❤️ by [Jigyashu]

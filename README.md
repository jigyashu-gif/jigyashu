# Futsal booking system

A React and Express application for reserving futsal courts. Players can check available times, make a booking and manage their reservations. Admins can manage courts and review bookings across users.

[Setup guide](futsal-booking-system/QUICKSTART.md) · [Project documentation](futsal-booking-system/README.md) · [Source code](futsal-booking-system/)

## How a booking request works

1. A player signs in. The [user model](futsal-booking-system/server/models/User.js) checks the password with bcrypt. The [authentication controller](futsal-booking-system/server/controllers/authController.js) returns a signed JSON Web Token (JWT).
2. The [React authentication context](futsal-booking-system/client/src/contexts/AuthContext.jsx) stores the user and token in local storage. The [API client](futsal-booking-system/client/src/services/api.js) sends the token in the Authorization header.
3. The [Express middleware](futsal-booking-system/server/middleware/auth.js) verifies the token and looks up the user. The [booking routes](futsal-booking-system/server/routes/bookings.js) also check the admin role before allowing access to the full booking list.
4. The [booking controller](futsal-booking-system/server/controllers/bookingController.js) handles the request using Sequelize and MySQL.

## A useful distinction

Signing in answers **who is making the request?** The role check answers **what can this person do?** Compare the personal booking list with the admin booking list in the same routes file to see where that distinction matters.

import User from './User.js';
import Ground from './Ground.js';
import Booking from './Booking.js';

// Define associations
User.hasMany(Booking, { foreignKey: 'user_id', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

Ground.hasMany(Booking, { foreignKey: 'ground_id', as: 'bookings' });
Booking.belongsTo(Ground, { foreignKey: 'ground_id', as: 'ground' });

export { User, Ground, Booking };

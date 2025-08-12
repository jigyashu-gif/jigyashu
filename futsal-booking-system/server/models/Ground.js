import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Ground = sequelize.define('Ground', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      len: [3, 100],
      notEmpty: true
    }
  },
  location: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      len: [5, 255],
      notEmpty: true
    }
  },
  status: {
    type: DataTypes.ENUM('available', 'unavailable', 'maintenance'),
    defaultValue: 'available',
    allowNull: false
  },
  hourly_rate: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 50.00,
    validate: {
      min: 0
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'grounds',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

export default Ground;

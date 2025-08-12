'use strict';

export const up = async (queryInterface, Sequelize) => {
  await queryInterface.createTable('bookings', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: Sequelize.INTEGER
    },
    user_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    ground_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'grounds',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    booking_date: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    start_time: {
      type: Sequelize.TIME,
      allowNull: false
    },
    end_time: {
      type: Sequelize.TIME,
      allowNull: false
    },
    status: {
      type: Sequelize.ENUM('confirmed', 'pending', 'cancelled', 'completed'),
      defaultValue: 'confirmed',
      allowNull: false
    },
    total_amount: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    notes: {
      type: Sequelize.TEXT,
      allowNull: true
    },
    created_at: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    },
    updated_at: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
    }
  });

  // Add composite index for checking availability
  await queryInterface.addIndex('bookings', ['ground_id', 'booking_date', 'start_time', 'end_time']);
  // Add index on user_id for user bookings
  await queryInterface.addIndex('bookings', ['user_id']);
};

export const down = async (queryInterface, Sequelize) => {
  await queryInterface.dropTable('bookings');
};

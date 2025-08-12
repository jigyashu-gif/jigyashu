'use strict';

export const up = async (queryInterface, Sequelize) => {
  await queryInterface.createTable('grounds', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: Sequelize.INTEGER
    },
    name: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    location: {
      type: Sequelize.STRING(255),
      allowNull: false
    },
    status: {
      type: Sequelize.ENUM('available', 'unavailable', 'maintenance'),
      defaultValue: 'available',
      allowNull: false
    },
    hourly_rate: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 50.00
    },
    description: {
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
};

export const down = async (queryInterface, Sequelize) => {
  await queryInterface.dropTable('grounds');
};

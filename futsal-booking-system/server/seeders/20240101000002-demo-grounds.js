'use strict';

export const up = async (queryInterface, Sequelize) => {
  await queryInterface.bulkInsert('grounds', [
    {
      name: 'Main Court A',
      location: 'Ground Floor, Building A',
      status: 'available',
      hourly_rate: 75.00,
      description: 'Premium futsal court with artificial turf and LED lighting',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      name: 'Main Court B',
      location: 'Ground Floor, Building A',
      status: 'available',
      hourly_rate: 75.00,
      description: 'Premium futsal court with artificial turf and LED lighting',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      name: 'Practice Court C',
      location: 'First Floor, Building B',
      status: 'available',
      hourly_rate: 50.00,
      description: 'Standard futsal court perfect for practice sessions',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      name: 'Mini Court D',
      location: 'Second Floor, Building B',
      status: 'available',
      hourly_rate: 40.00,
      description: 'Smaller court ideal for training and small group sessions',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      name: 'Championship Court',
      location: 'Premium Building, Third Floor',
      status: 'maintenance',
      hourly_rate: 100.00,
      description: 'Professional-grade court with spectator seating',
      created_at: new Date(),
      updated_at: new Date()
    }
  ], {});
};

export const down = async (queryInterface, Sequelize) => {
  await queryInterface.bulkDelete('grounds', null, {});
};

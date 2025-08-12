'use strict';
import bcrypt from 'bcryptjs';

export const up = async (queryInterface, Sequelize) => {
  const hashedPassword = await bcrypt.hash('admin123', 12);
  const userPassword = await bcrypt.hash('user123', 12);

  await queryInterface.bulkInsert('users', [
    {
      name: 'Admin User',
      email: 'admin@futsalbooking.com',
      password_hash: hashedPassword,
      role: 'admin',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      name: 'John Doe',
      email: 'john@example.com',
      password_hash: userPassword,
      role: 'user',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      name: 'Jane Smith',
      email: 'jane@example.com',
      password_hash: userPassword,
      role: 'user',
      created_at: new Date(),
      updated_at: new Date()
    }
  ], {});
};

export const down = async (queryInterface, Sequelize) => {
  await queryInterface.bulkDelete('users', null, {});
};

'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
  
    await queryInterface.createTable('refresh_tokens', { 
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      token : {
        type: Sequelize.TEXT,
        allowNull: false
      },
      user_id : {
        type: Sequelize.INTEGER,
        allowNull: false 
      },
      avatar : {
        type: Sequelize.STRING,
        allowNull: true
      },
       role : {
        type: Sequelize.ENUM,
        values:['admin, student'],
        allowNull: true
      },
       email : {
        type: Sequelize.STRING,
        allowNull: false 
      },
       password : {
        type: Sequelize.STRING,
        allowNull: true
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false
    }
  });
    await queryInterface.addConstraint('refresh_tokens',{
      type: 'unique',
      fields:['user_id'],
      name: 'REFRESH_TOKENS_USERS_ID',
      references: {
        table: 'users',
        fields: 'id'
      }
    })
  },

  async down (queryInterface, Sequelize) {
 
    await queryInterface.dropTable('refresh_tokens');
  
  }
};
'use strict';
const {
  Model
} = require('sequelize');


const bcrypt = require('bcrypt');
const { serverConfig } = require('../config');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here

      this.belongsToMany(models.Role, {
        through: models.User_Role,
        as: 'roles',
        foreignKey: 'userId',
        otherKey: 'roleId'
      });

    }
  };
  User.init({
    name:{ 
      
      type: DataTypes.STRING, 
      allowNull: false,

    },
    email: { 

      type: DataTypes.STRING, 
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,  // checks for email format
      }
    
    },
    password: { 

      type: DataTypes.STRING, 
      allowNull: false,
      validate: {
        len: [5, 50],  // password length between 5 and 50 characters
      }
    
    },
  }, {
    sequelize,
    modelName: 'User',
  });

  // encrypt the password before saving the user to the database using bcrypt and hook provided by sequelize

  User.beforeCreate( function encrypt(user) {
  
    const encryptedPassword = bcrypt.hashSync(user.password, +serverConfig.SALT_ROUNDS);
    user.password = encryptedPassword;
   
  });

  return User;
};
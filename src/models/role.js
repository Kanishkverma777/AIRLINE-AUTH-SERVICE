'use strict';
const {
  Model
} = require('sequelize');

const { enums } = require('../utils/common');
const { ADMIN, CUSTOMER, AIRPLANE_COMPANY } = enums.USER_ROLES;


module.exports = (sequelize, DataTypes) => {
  class Role extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here

      this.belongsToMany(models.User , {
        through: models.User_Role,
        as: 'users',
        foreignKey: 'roleId',
        otherKey: 'userId',
      });

    }
  };
  Role.init({
    name: {
      type: DataTypes.ENUM,
      values: [ADMIN, CUSTOMER, AIRPLANE_COMPANY],
      allowNull: false,
      defaultValue: CUSTOMER,  // default role is CUSTOMER
    }
  }, {
    sequelize,
    modelName: 'Role',
  });
  return Role;
};
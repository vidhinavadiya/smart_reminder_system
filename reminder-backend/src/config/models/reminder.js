'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class reminder extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // reminder -> user (Many-to-One)
      this.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'users'
      });
    }
  }
  reminder.init({
      id: {
        allowNull: false,
        // autoIncrement: true,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
      },
      userId: {
        type: DataTypes.STRING,
        allowNull: false
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      description: {
        type: DataTypes.TEXT
      },
      scheduledTime: {
        type: DataTypes.DATE,
        allowNull: false
      },
      timezone: {
        type: DataTypes.STRING,
        allowNull: false
      },
      status: {
        type: DataTypes.STRING,
        defaultValue: 'pending'  // 'pending','done','missed'
      },
      repeatType: {
        type: DataTypes.STRING,
        defaultValue: "none" // none / daily / weekly
      },
      isMissed: {
          type: DataTypes.BOOLEAN,
          defaultValue: false
      }
  }, {
    sequelize,
    modelName: 'Reminder',
    tableName: 'reminders',
    timestamps: true
  });
  return reminder;
};
'use strict';
const {
  Model
} = require('sequelize');
const slugify = require('slugify');
module.exports = (sequelize, DataTypes) => {
  class user extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      //user -> reminder (one-to-many)
      this.hasMany(models.Reminder, {
        foreignKey: 'userId',
        as: 'reminders'
      });
    }
  }
  user.init({
     id: {
        allowNull: false,
        // autoIncrement: true,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
      },
      username: {
        type: DataTypes.STRING,
        allowNull: false
      },
      slug: {
        type: DataTypes.STRING,
        unique: true
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false
      },
      role: {
        type: DataTypes.ENUM('admin','user'),
        defaultValue: "user"
      },
      timezone: {
        type: DataTypes.STRING,
        defaultValue: 'UTC'
      },
      fcmToken: {
        type: DataTypes.TEXT,
        allowNull: true
      },
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true
  });

    //hook
    user.beforeCreate((user) => {
      user.slug = slugify(user.username, {
        lower: true
      }) + "-" + Date.now();
    });
  return user;
};
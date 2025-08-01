import { DataTypes } from "sequelize";
import sequelize from "./db.js";

const sysAdminModel = sequelize.define('sysAdmins', {
  sysAdminId: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    allowNull: false,
  },
  sysAdminUsername: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  sysAdminFullName: {
    type: DataTypes.STRING,
  },
  sysAdminEmail: {
    type: DataTypes.STRING,
    unique: true,
  },
  sysAdminPhone: {
    type: DataTypes.STRING,
  },
  sysAdminPassword: {
    type: DataTypes.STRING,
  },
  sysAdminRole: {
    type: DataTypes.STRING,
  },
  sysAdminStatus: {
    type: DataTypes.ENUM('inactive', 'active', 'blocked'),
    allowNull: false,
    defaultValue: 'inactive',
  },
}, {
  timestamps: true,
});

export default sysAdminModel;

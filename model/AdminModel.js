import { DB } from '../DB/DB.js'
import { DataTypes } from 'sequelize'

export const AdminModel = DB.define('admin', {
  expense: {
    type: DataTypes.STRING,
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
},
  {
    tableName: 'admin',
    freezeTableName: true,
    timestamps: false
  },
)

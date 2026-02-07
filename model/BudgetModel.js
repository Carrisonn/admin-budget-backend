import { DB } from '../DB/DB.js'
import { DataTypes } from 'sequelize'

export const BudgetModel = DB.define('budget', {
  budget: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
},
  {
    tableName: 'budget',
    freezeTableName: true,
    timestamps: false
  }
)
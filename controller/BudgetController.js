import { BudgetModel } from '../model/BudgetModel.js'
import { validateData } from '../validations/validations.js'

export async function getBudget(req, res) {
  try {
    const { budget } = await BudgetModel.findOne({ order: [['id', 'DESC']] }) ?? { budget: 0 }
    res.status(200).json({ budget })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'En estos momentos nuestros servicios no están disponibles' })
  }
}

export async function createBudget(req, res) {
  const { isValidData, message } = validateData(req.body)
  if (!isValidData) return res.status(400).json({ message })

  try {
    const { budget } = await BudgetModel.create({ ...req.body })
    res.status(201).json({ budget, message: 'Presupuesto Agregado' })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'En estos momentos nuestros servicios no están disponibles' })
  }
}
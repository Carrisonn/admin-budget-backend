import { AdminModel } from '../model/AdminModel.js'
import { validateData } from '../validations/validations.js'

export async function getExpenses(req, res) {
  try {
    const expenses = await AdminModel.findAll()
    res.status(200).json({ expenses })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Hay un problema con el servidor' })
  }
}

export async function createExpense(req, res) {
  const { isValidData, message } = validateData(req.body)
  if (!isValidData) return res.status(400).json({ message })

  try {
    const newExpense = await AdminModel.create({ ...req.body })
    res.status(200).json({ newExpense, message: 'Gasto agregado' })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Hay un problema con el servidor' })
  }
}

export async function deleteExpense(req, res) {
  const { id } = req.params
  if (!id) return res.status(400).json({ message: 'Falta el ID del gasto' })

  try {
    const expenseToDelete = await AdminModel.findByPk(id)
    if (!expenseToDelete) return res.status(404).json({ message: 'No se ha podido borrar el gasto o ya ha sido borrado' })

    await expenseToDelete.destroy()
    res.status(200).json({ expenseToDelete, message: 'Gasto eliminado' })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Hay un problema con el servidor' })
  }
}
import { Router } from 'express'
import { getExpenses, createExpense, deleteExpense } from '../controller/AdminController.js'
import { getBudget, createBudget } from '../controller/BudgetController.js'

export const router = Router()

router.get('/expense', getExpenses)
router.post('/expense', createExpense)
router.delete('/expense/:id', deleteExpense)

router.get('/budget', getBudget)
router.post('/budget', createBudget)
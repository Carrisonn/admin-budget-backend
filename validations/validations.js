export function validateData(data) {
  const { expense, quantity, budget } = data

  const isInvalidExpense = expense in data && !isValidString(expense)
  if (isInvalidExpense) return { isValidData: false, message: 'El gasto introducido es inválido' }

  const isInvalidQuantity = quantity in data && !isValidPositiveNumber(quantity)
  if (isInvalidQuantity) return { isValidData: false, message: 'La cantidad introducida es inválida' }

  const isInvalidBudget = budget in data && !isValidPositiveNumber(budget)
  if (isInvalidBudget) return { isValidData: false, message: 'El presupuesto introducido en inválido' }

  return { isValidData: true }
}

function isValidString(string) {
  return typeof string === 'string' && string.trim() !== ''
}

function isValidPositiveNumber(number) {
  return typeof number === 'number' && number > 0
}


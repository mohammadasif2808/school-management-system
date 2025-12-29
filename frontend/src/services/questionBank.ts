import api from './api'

export const listQuestionBankQuestions = async () => {
  const res = await api.get('/question-bank/questions')
  return res.data
}

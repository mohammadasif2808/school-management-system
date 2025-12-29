import api from './api'

export const listOnlineExamTeacherExams = async () => {
  const res = await api.get('/online-exam/teacher/exams')
  return res.data
}

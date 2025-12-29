import api from './api'

export const listClassTimetables = async () => {
  const res = await api.get('/timetable')
  return res.data
}

export const listTeacherTimetables = async () => {
  const res = await api.get('/timetable/teacher')
  return res.data
}

export const listSchoolTimetables = async () => {
  const res = await api.get('/timetable/school')
  return res.data
}

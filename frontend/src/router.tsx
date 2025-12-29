import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import MainLayout from './components/MainLayout'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './contexts/AuthContext'

import StudentList from './pages/students/StudentList'
import StudentForm from './pages/students/StudentForm'
import StaffList from './pages/staff/StaffList'
import StaffForm from './pages/staff/StaffForm'
import ResultsList from './pages/results/ResultsList'
import ResultForm from './pages/results/ResultForm'
import VisitorsLog from './pages/frontoffice/VisitorsLog'
import PhoneCalls from './pages/frontoffice/PhoneCalls'
import HalfDayNotices from './pages/frontoffice/HalfDayNotices'
import Postal from './pages/frontoffice/Postal'
import AdmissionEnquiries from './pages/frontoffice/AdmissionEnquiries'
import Complaints from './pages/frontoffice/Complaints'
import FrontOfficeSetup from './pages/frontoffice/FrontOfficeSetup'
import Parents from './pages/people/Parents'
import PromoteStudents from './pages/students/PromoteStudents'
import RollNumbers from './pages/students/RollNumbers'
import StudentAttendance from './pages/attendance/StudentAttendance'
import StudentAttendanceReport from './pages/attendance/StudentAttendanceReport'

// Finance
import FeesIndex from './pages/finance/FeesIndex'
import FeesGeneration from './pages/finance/FeesGeneration'
import FeesCollect from './pages/finance/FeesCollect'
import FeesReport from './pages/finance/FeesReport'
import AccountsIndex from './pages/finance/AccountsIndex'
import ExpensesIndex from './pages/finance/ExpensesIndex'
import FeeHeads from './pages/finance/FeeHeads'
import FeeHeadCreate from './pages/finance/FeeHeadCreate'
import ClassFeePlans from './pages/finance/ClassFeePlans'
import ClassFeePlanCreate from './pages/finance/ClassFeePlanCreate'
import FeeFineRules from './pages/finance/FeeFineRules'
import FineRuleCreate from './pages/finance/FineRuleCreate'

// Academic pages
import Classrooms from './pages/academic/Classrooms'
import Subjects from './pages/academic/Subjects'
import Classes from './pages/academic/Classes'
import Timetable from './pages/academic/Timetable'
import TimetableTeacher from './pages/academic/TimetableTeacher'
import TimetableSchool from './pages/academic/TimetableSchool'
import StudyMaterials from './pages/academic/StudyMaterials'
import Homework from './pages/academic/Homework'
import Assignments from './pages/academic/Assignments'
import QuestionBankQuestions from './pages/academic/QuestionBankQuestions'
import OnlineExamTeacherExams from './pages/academic/OnlineExamTeacherExams' 
const AppRouter: React.FC = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="students" element={<StudentList />} />
          <Route path="students/new" element={<StudentForm />} />
          <Route path="students/:id/edit" element={<StudentForm />} />

          <Route path="staff" element={<StaffList />} />
          <Route path="staff/new" element={<StaffForm />} />
          <Route path="staff/:id/edit" element={<StaffForm />} />
          <Route path="results" element={<ResultsList />} />
          <Route path="results/new" element={<ResultForm />} />
          <Route path="results/:id/edit" element={<ResultForm />} />

          <Route path="front-office/visitors" element={<VisitorsLog />} />
          <Route path="promote-students" element={<PromoteStudents />} />
          <Route path="roll-numbers" element={<RollNumbers />} />
          <Route path="attendance/student" element={<StudentAttendance />} />
          <Route path="attendance/report" element={<StudentAttendanceReport />} />

          {/* Finance & Accounts */}
          <Route path="fees" element={<FeesIndex />} />
          <Route path="fees/fee-heads" element={<FeeHeads />} />
          <Route path="fees/fee-heads/create" element={<FeeHeadCreate />} />
          <Route path="fees/class-fee-plans" element={<ClassFeePlans />} />
          <Route path="fees/class-fee-plans/create" element={<ClassFeePlanCreate />} />
          <Route path="fees/fine-rules" element={<FeeFineRules />} />
          <Route path="fees/fine-rules/create" element={<FineRuleCreate />} />
          <Route path="fees/generate" element={<FeesGeneration />} />
          <Route path="fees/collect" element={<FeesCollect />} />
          <Route path="fees/report" element={<FeesReport />} />
          <Route path="accounts" element={<AccountsIndex />} />
          <Route path="expenses" element={<ExpensesIndex />} />
          <Route path="front-office/phone-calls" element={<PhoneCalls />} />
          <Route path="front-office/half-day-notices" element={<HalfDayNotices />} />
          <Route path="front-office/postal" element={<Postal />} />
          <Route path="front-office/admission-enquiries" element={<AdmissionEnquiries />} />
          <Route path="front-office/complaints" element={<Complaints />} />
          <Route path="front-office/setup" element={<FrontOfficeSetup />} />

          <Route path="parents" element={<Parents />} />

          {/* Academic routes */}
          <Route path="classrooms" element={<Classrooms />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="classes" element={<Classes />} />
          <Route path="timetable" element={<Timetable />} />
          <Route path="timetable/teacher" element={<TimetableTeacher />} />
          <Route path="timetable/school" element={<TimetableSchool />} />
          <Route path="study-materials" element={<StudyMaterials />} />
          <Route path="homework" element={<Homework />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="question-bank/questions" element={<QuestionBankQuestions />} />
          <Route path="online-exam/teacher/exams" element={<OnlineExamTeacherExams />} />

          {/* Add more routes per module here */}
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}

export default AppRouter

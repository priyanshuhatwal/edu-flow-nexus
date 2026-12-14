import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../../../shared/layout/ProtectedRoute";
import Classes from "../pages/Classes";
import Dashboard from "../pages/Dashboard";
import AddTeacher from "../pages/AddTeacher";
import TeachersList from "../pages/TeachersList";
import StudentList from "../pages/StudentList";
import AddStudent from "../pages/AddStudent";
import EditTeacher from "../pages/EditTeacher";
import EditStudent from "../pages/EditStudent";
import Teacherprofile from "../pages/Teacherprofile";
import AddClass from "../pages/AddClass";
import ClassDetails from "../pages/ClassDetails";
import AddSubject from "../pages/AddSubject";
import SubjectList from "../pages/SubjectList ";
import SubjectDetails from "../pages/SubjectDetails";
import EditSubject from "../pages/EditSubject";
import AddAttendance from "../pages/AddAttendance";
import StudentAttendance from "../pages/AddstudentAttendance";
import TeacherAttendance from "../pages/AddTeacherAttendance";
import AttendanceRecords from "../pages/AttendanceRecords";
import EditAttendance from "../pages/EditAttendance";
import PaymentPage from "../pages/PaymentPage";
import StudentPaymentCheckPage from "../components/payments/check/CheckStudent";
import TeacherPaymentCheckPage from "../components/payments/check/CheckTeacher";
import StudentDetails from "../pages/StudentDetails";
import CreateFee from "../pages/createFee";
import ClassFeeStructure from "../pages/ClassFeeStructure";
import TeacherDetails from "../pages/TeacherDetails";
import Schedule from "../pages/Schedule";
import AddSchedule from "../pages/AddSchedule";
import ViewSchedule from "../pages/ViewSchedule";
import EditSchedule from "../pages/EditSchedule";
import AssingedTeachers from "../pages/AssingedTeachers";
const AdminRoutes = () => {
  return (
    <ProtectedRoute allowedRoles={["admin", 'staff']}>
      <Routes>
        <Route
          path="dashboard"
          element={
            <Dashboard />
          }
        />
        <Route
          path="classes"
          element={
            <Classes />
          }
        />
        <Route
          path="create-teacher"
          element={
            <AddTeacher />
          }
        />
        <Route
          path="teachers"
          element={
            <TeachersList />
          }
        />
        <Route
          path="addStudent"
          element={

            <AddStudent />

          }
        />
        <Route
          path="students"
          element={

            <StudentList />

          }
        />
        <Route
          path="edit-teacher/:id"
          element={

            <EditTeacher />

          }
        />
        <Route
          path="edit-student/:id"
          element={

            <EditStudent />

          }
        />
        <Route
          path="teacher/:id"
          element={

            <Teacherprofile />

          }
        />
        <Route
          path="addClass"
          element={

            <AddClass />

          }
        />
        <Route
          path="ClassDetails/:id"
          element={

            <ClassDetails />

          }
        />
        <Route
          path="addsubject"
          element={

            <AddSubject />

          }
        />
        <Route
          path="SubjectList"
          element={

            <SubjectList />

          }
        />
        <Route
          path="SubjectDetails/:id"
          element={

            <SubjectDetails />

          }
        />
        <Route
          path="Subjectedit/:id"
          element={

            <EditSubject />

          }
        />
        <Route
          path="addattendance"
          element={

            <AddAttendance />

          }
        />
        <Route
          path="studentattendance"
          element={

            <StudentAttendance />

          }
        />
        <Route
          path="teacherattendance"
          element={

            <TeacherAttendance />

          }
        />
        <Route
          path="attendance/view"
          element={

            <AttendanceRecords />

          }
        />
        <Route
          path="attendance/edit"
          element={

            <EditAttendance />

          }
        />
        <Route
          path="payment-records"
          element={

            <PaymentPage />

          }
        />
        <Route
          path="payments/check/student"
          element={

            <StudentPaymentCheckPage />

          }
        />
        <Route
          path="payments/check/teacher"
          element={

            <TeacherPaymentCheckPage />

          }
        />
        <Route
          path="student/:id"
          element={

            <StudentDetails />

          }
        />
        <Route
          path="createFee"
          element={

            <CreateFee />

          }
        />
        <Route
          path="class-fee-records"
          element={

            <ClassFeeStructure />

          }
        />
        <Route
          path="teacherDetails/:id"
          element={

            <TeacherDetails />

          }
        />
        <Route
          path="schedule"
          element={

            <Schedule />

          }
        />
        <Route
          path="addSchedule"
          element={

            <AddSchedule />

          }
        />
        <Route
          path="viewSchedule/:id"
          element={

            <ViewSchedule />

          }
        />
        <Route
          path="editSchedule/:id"
          element={
            <EditSchedule />
          }
        />
        <Route
          path="/:id/assignTeachers"
          element={
            <AssingedTeachers />
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </ProtectedRoute>
  );
};

export default AdminRoutes;

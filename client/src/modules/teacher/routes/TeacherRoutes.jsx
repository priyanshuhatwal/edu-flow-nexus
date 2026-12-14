import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "../../../context/AuthContext";
import Dashboard from "../pages/Dashboard";
import HealthDashboard from "../pages/HealthDashboard";
import MyClass from "../pages/MyClass";
import ClassRoomDetail from "../pages/ClassRoomDetail";
import LaunchLiveClass from "../pages/LaunchLiveClass";
import AssignmentsPage from "../pages/AssignmentsPage";
import ViewAssignments from "../pages/ViewAssignments";
import TeacherSchedule from "../pages/TeacherSchedule";
import MyStudents from "../pages/MyStudents";
import AddStudent from "../pages/AddStudent";
import StudentProfile from "../pages/StudentProfile";
import Attendance from "../pages/Attendance";
import NewAssignment from "../pages/AddAssignment";
import Results from "../pages/Results";
import AddMarks from "../pages/AddMarks";
const TeacherRoutes = () => {
    return (
        <AuthProvider>
            <Routes>
                <Route
                    path="Dashboard"
                    element={
                        <Dashboard />
                    }
                />
                <Route
                    path="newAssignments"
                    element={
                        <NewAssignment />
                    }
                />
                <Route
                    path="healthDashboard"
                    element={
                        <HealthDashboard />
                    }
                />
                <Route
                    path="classes"
                    element={
                        <MyClass />
                    }
                />
                <Route
                    path="class-room/:classId"
                    element={
                        <ClassRoomDetail />
                    }
                />
                <Route
                    path="liveClass"
                    element={
                        <LaunchLiveClass />
                    }
                />
                <Route
                    path="assignments"
                    element={
                        <AssignmentsPage />
                    }
                />
                <Route
                    path="assignments/new"
                    element={
                        <NewAssignment />
                    }
                />
                <Route
                    path="assignments/view/:id"
                    element={
                        <ViewAssignments />
                    }
                />
                <Route
                    path="schedule"
                    element={
                        <TeacherSchedule />
                    }
                />
                <Route
                    path="mystudents"
                    element={
                        <MyStudents />
                    }
                />
                <Route
                    path="addstudent"
                    element={
                        <AddStudent />
                    }
                />
                <Route
                    path="student/:id"
                    element={
                        <StudentProfile />
                    }
                />
                <Route
                    path="/attendance"
                    element={
                        <Attendance />
                    }
                />
                <Route
                    path="/results"
                    element={
                        <Results />
                    }
                />
                <Route
                    path="/addMarks"
                    element={
                        <AddMarks />
                    }
                />
            </Routes>
        </AuthProvider>
    );
};

export default TeacherRoutes;

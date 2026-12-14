import { Routes, Route } from "react-router-dom";
import AuthRoutes from "../modules/auth/router/AuthRotes";
import AdminRoutes from "../modules/admin/routes/AdminRoutes";
import TeacherRoutes from "../modules/teacher/routes/TeacherRoutes";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/*" element={<AuthRoutes />} />
      <Route path="/admin/*" element={<AdminRoutes />} />
      <Route path="/teacher/*" element={<TeacherRoutes />} />
    </Routes>
  );
};

export default AppRoutes;

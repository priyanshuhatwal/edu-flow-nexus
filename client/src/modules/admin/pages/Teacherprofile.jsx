import { useState, useEffect, use } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AppLayout from "../../../shared/layout/AppLayout";
import api from "../../../api/axiosInstance";
import TeacherIdCardUI from "../components/teacher/TeacherIdCard";

const Teacherprofile = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [teacher, setTeacher] = useState([]);

  const fetchTeacherDetails = async () => {
    setLoading(true);
    try {
        const res = await api.get(`/users/teachers/${id}`);
        setTeacher(res.data?.teacher);
        
    } catch (error) {
      console.error("Error Fetching Teacher Details", error);
    } finally {
      setLoading(false);
    }
  };

    useEffect(() => {
        fetchTeacherDetails();
    }, [id]);

  return (
    <AppLayout>
      <div>
        <TeacherIdCardUI teacher={teacher} />
      </div>
    </AppLayout>
  );
};

export default Teacherprofile;

import React, { useEffect, useState } from "react";
import api from "../../../api/axiosInstance";
import { Clock, MapPin, User, Mail, BookOpen, Calendar as CalendarIcon } from "lucide-react";
import AppLayout from "../../../shared/layout/AppLayout";

const TeacherSchedule = () => {
    const [schedule, setSchedule] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeTab, setActiveTab] = useState("All");


    const userId = localStorage.getItem('userId')
    JSON.parse(userId)

    const days = ["All", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                const response = await api.get(`/schedules`);
                setSchedule(response.data);
            } catch (err) {
                setError("Failed to load schedule. Please try again later.");
            } finally {
                setLoading(false);
            }
        };
        fetchSchedule();
    }, []);

    const filteredSchedule = activeTab === "All"
        ? schedule
        : schedule.filter(item => item.dayOfWeek === activeTab);

    const getColor = (color) => {
        const colors = {
            indigo: "bg-indigo-50 border-indigo-200 text-indigo-700 icon-indigo-500",
            blue: "bg-blue-50 border-blue-200 text-blue-700 icon-blue-500",
            green: "bg-green-50 border-green-200 text-green-700 icon-green-500",
            red: "bg-red-50 border-red-200 text-red-700 icon-red-500",
            yellow: "bg-yellow-50 border-yellow-200 text-yellow-700 icon-yellow-500",
        };
        return colors[color] || "bg-gray-50 border-gray-200 text-gray-700";
    };

    if (loading) return (
        <div className="flex flex-col justify-center items-center h-screen space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            <p className="text-gray-500 font-medium">Loading your classes...</p>
        </div>
    );

    return (
        <AppLayout>
            <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8">
                {/* Header Section */}
                <div className="max-w-7xl mx-auto mb-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Academic Schedule</h1>
                            <p className="text-slate-500 mt-1">Manage and view your upcoming lecture sessions.</p>
                        </div>
                        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200">
                            {days.map(day => (
                                <button
                                    key={day}
                                    onClick={() => setActiveTab(day)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === day
                                            ? "bg-indigo-600 text-white shadow-md"
                                            : "text-slate-600 hover:bg-slate-50"
                                        }`}
                                >
                                    {day}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Grid Section */}
                <div className="max-w-7xl mx-auto">
                    {filteredSchedule.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredSchedule.map((item, index) => {
                                const theme = getColor(item.colorCategory);
                                return (
                                    <div key={index} className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
                                        {/* Decorative Color Strip */}
                                        <div className={`h-2 ${theme.split(' ')[0].replace('bg-', 'bg-')}`}></div>

                                        <div className="p-6">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className={`p-2 rounded-lg ${theme}`}>
                                                    <BookOpen size={20} />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-1 rounded">
                                                    {item.dayOfWeek}
                                                </span>
                                            </div>

                                            <h3 className="text-xl font-bold text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors">
                                                {item.subject}
                                            </h3>

                                            <div className="space-y-3 mt-6">
                                                <div className="flex items-center text-slate-600">
                                                    <Clock size={16} className="mr-3 text-slate-400" />
                                                    <span className="text-sm font-medium">{item.startTime} — {item.endTime}</span>
                                                </div>
                                                <div className="flex items-center text-slate-600">
                                                    <MapPin size={16} className="mr-3 text-slate-400" />
                                                    <span className="text-sm font-medium">Room {item.room}</span>
                                                </div>
                                                <div className="pt-4 border-t border-slate-100 mt-4">
                                                    <div className="flex items-center">
                                                        <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center mr-3">
                                                            <User size={14} className="text-slate-500" />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-semibold text-slate-800 leading-tight">{item.teacherId?.name}</p>
                                                            <p className="text-xs text-slate-500">{item.teacherId?.email}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {item.notes && (
                                            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100">
                                                <p className="text-xs italic text-slate-500 truncate">
                                                    " {item.notes} "
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                            <CalendarIcon size={48} className="mx-auto text-slate-300 mb-4" />
                            <h3 className="text-lg font-medium text-slate-900">No classes found</h3>
                            <p className="text-slate-500">There are no schedules listed for {activeTab}.</p>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
};

export default TeacherSchedule;
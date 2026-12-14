import React, { useState, useEffect } from 'react';
import AppLayout from '../../../shared/layout/AppLayout';
import api from '../../../api/axiosInstance';
import { 
  Search, Plus, Layers, MapPin, Loader2, 
  Trash2, Edit3, Eye // Added Eye for View
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Schedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [filteredSchedules, setFilteredSchedules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const res = await api.get('/schedules');
      setSchedules(res.data || []);
      setFilteredSchedules(res.data || []);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSchedules(); }, []);

  useEffect(() => {
    const filtered = schedules.filter((item) =>
      item.teacherId?.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.subject?.toLowerCase().includes(search.toLowerCase()) ||
      item.room?.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredSchedules(filtered);
  }, [search, schedules]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this schedule? This action cannot be undone.")) {
      try {
        await api.delete(`/schedules/${id}`);
        setSchedules(schedules.filter(s => s._id !== id));
        // Also update filtered list immediately for UI responsiveness
        setFilteredSchedules(filteredSchedules.filter(s => s._id !== id));
      } catch (err) {
        alert("Failed to delete schedule. Please try again.");
      }
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#FBFBFE] p-6 lg:p-10">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200">
                <Layers className="text-white" size={24} />
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Master Schedule</h1>
            </div>
            <p className="text-slate-500 font-medium ml-1">Manage institutional time slots in real-time.</p>
          </div>
          <Link to="/admin/addSchedule" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-xl transition-all active:scale-95">
            <Plus size={20} /> New Allocation
          </Link>
        </header>

        {/* Search Bar */}
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" placeholder="Search teacher, subject or room..." value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-50 transition-all"
              />
            </div>
          </div>

          {/* Table Section */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[11px] font-black uppercase text-slate-400 border-b border-slate-100">
                  <th className="px-8 py-5">Teacher & Subject</th>
                  <th className="px-8 py-5">Location</th>
                  <th className="px-8 py-5">Time Schedule</th>
                  <th className="px-8 py-5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading ? (
                  <tr><td colSpan="4" className="py-20 text-center"><Loader2 className="animate-spin mx-auto text-indigo-500" /></td></tr>
                ) : filteredSchedules.length > 0 ? (
                  filteredSchedules.map((item) => (
                    <tr key={item._id} className="hover:bg-indigo-50/30 transition-colors group">
                      <td className="px-8 py-5">
                        <p className="font-bold text-slate-900">{item.teacherId?.name || 'Unassigned'}</p>
                        <p className="text-xs font-semibold text-indigo-600 uppercase">{item.subject}</p>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                          <MapPin size={16} className="text-slate-400" /> {item.room}
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <div className="text-sm font-bold text-slate-700">{item.dayOfWeek}</div>
                        <div className="text-xs text-slate-400">{item.startTime} - {item.endTime}</div>
                      </td>
                      
                      {/* ACTION BUTTONS GROUP */}
                      <td className="px-8 py-5">
                        <div className="flex items-center justify-center gap-2">
                          {/* VIEW BUTTON */}
                          <Link 
                            to={`/admin/viewSchedule/${item._id}`} 
                            title="View Details"
                            className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all rounded-lg"
                          >
                            <Eye size={18} />
                          </Link>

                          {/* EDIT BUTTON */}
                          <Link 
                            to={`/admin/editSchedule/${item._id}`} 
                            title="Edit Schedule"
                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all rounded-lg"
                          >
                            <Edit3 size={18} />
                          </Link>

                          {/* DELETE BUTTON */}
                          <button 
                            onClick={() => handleDelete(item._id)} 
                            title="Delete Schedule"
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all rounded-lg"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="py-20 text-center text-slate-400 font-medium">
                      No schedules found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Schedule;
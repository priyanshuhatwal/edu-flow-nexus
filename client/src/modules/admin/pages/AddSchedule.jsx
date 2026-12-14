import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../../../shared/layout/AppLayout';
import api from '../../../api/axiosInstance';
import {
  ChevronLeft,
  Save,
  Info,
  Clock,
  User,
  BookOpen,
  MapPin,
  Calendar,
  FileText,
  Loader2
} from 'lucide-react';

const AddSchedule = () => {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [loadingTeachers, setLoadingTeachers] = useState(false);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    teacherId: '',
    subject: '',
    room: '',
    dayOfWeek: 'Monday',
    startTime: '',
    endTime: '',
    colorCategory: 'indigo',
    notes: ''
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        setLoadingTeachers(true);
        const response = await api.get('/users/teachers');
        const teachersData = response.data?.teachers || response.data?.users || response.data || [];
        setTeachers(Array.isArray(teachersData) ? teachersData : []);
      } catch (err) {
        console.error('Teacher fetch error:', err);
      } finally {
        setLoadingTeachers(false);
      }
    };
    fetchTeachers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'teacherId') {
      const selectedTeacher = teachers.find(t => t._id === value);
      setFormData(prev => ({
        ...prev,
        teacherId: value,
        subject: selectedTeacher?.details?.subject || ''
      }));
      return;
    }
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateTime = () => {
    if (!formData.startTime || !formData.endTime) {
      setError('Please select both start and end times.');
      return false;
    }
    if (formData.startTime >= formData.endTime) {
      setError('End time must be after start time.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!validateTime()) return;

    try {
      setLoadingSubmit(true);
      await api.post('/schedules', formData);
      // Optional: Success toast here
      navigate(-1); 
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create schedule.');
    } finally {
      setLoadingSubmit(false);
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-10">
        <div className="max-w-5xl mx-auto">
          
          {/* TOP BAR */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-5">
              <button 
                onClick={() => navigate(-1)}
                className="group p-2.5 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition-all"
              >
                <ChevronLeft size={22} className="text-slate-600 group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  New Class Schedule
                </h1>
                <p className="text-slate-500 font-medium">Configure timing and venue for your staff.</p>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loadingSubmit}
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-200 transition-all active:scale-95 disabled:opacity-70"
            >
              {loadingSubmit ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
              {loadingSubmit ? 'Processing...' : 'Publish Schedule'}
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
              <Info size={18} />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT COLUMN: MAIN INFO */}
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-6 text-indigo-600">
                  <div className="p-2 bg-indigo-50 rounded-lg">
                    <BookOpen size={20} />
                  </div>
                  <h2 className="font-bold text-lg text-slate-800">Assignment Details</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Teacher Select */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Assigned Teacher</label>
                    <div className="relative group">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={19} />
                      <select
                        name="teacherId"
                        value={formData.teacherId}
                        onChange={handleChange}
                        required
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all appearance-none cursor-pointer text-slate-700"
                      >
                        <option value="">{loadingTeachers ? 'Fetching...' : 'Select a teacher'}</option>
                        {teachers.map((t) => (
                          <option key={t._id} value={t._id}>{t.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Course / Subject</label>
                    <div className="relative">
                      <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                      <input
                        type="text"
                        value={formData.subject}
                        readOnly
                        placeholder="Auto-filled"
                        className="w-full pl-11 pr-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 italic outline-none"
                      />
                    </div>
                  </div>

                  {/* Room */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Classroom / Laboratory</label>
                    <div className="relative group">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={19} />
                      <input
                        type="text"
                        name="room"
                        value={formData.room}
                        onChange={handleChange}
                        placeholder="e.g. Room 402 or Physics Lab"
                        required
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes Section */}
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
                <div className="flex items-center gap-2 mb-6 text-slate-600">
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <FileText size={20} />
                  </div>
                  <h2 className="font-bold text-lg text-slate-800">Additional Remarks</h2>
                </div>
                <textarea
                  name="notes"
                  rows="4"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any specific instructions for this session..."
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all resize-none"
                />
              </div>
            </div>

            {/* RIGHT COLUMN: TIMING */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm sticky top-8">
                <div className="flex items-center gap-2 mb-8 text-indigo-600">
                  <div className="p-2 bg-indigo-50 rounded-lg">
                    <Clock size={20} />
                  </div>
                  <h2 className="font-bold text-lg text-slate-800">Schedule Timing</h2>
                </div>

                {/* Day Selection Chips */}
                <div className="space-y-3 mb-8">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Calendar size={16} /> Select Day
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {days.map(day => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, dayOfWeek: day }))}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border ${
                          formData.dayOfWeek === day 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100' 
                          : 'bg-white border-slate-200 text-slate-500 hover:border-indigo-300'
                        }`}
                      >
                        {day.substring(0, 3)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Inputs */}
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Start Time</label>
                    <input
                      type="time"
                      name="startTime"
                      value={formData.startTime}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all font-medium text-slate-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">End Time</label>
                    <input
                      type="time"
                      name="endTime"
                      value={formData.endTime}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all font-medium text-slate-700"
                    />
                  </div>
                </div>

                {/* Preview Card */}
                <div className="mt-8 p-4 bg-indigo-50/50 rounded-2xl border border-dashed border-indigo-200">
                  <p className="text-xs font-bold text-indigo-400 uppercase mb-2">Session Preview</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-indigo-900">{formData.dayOfWeek || 'Select Day'}</span>
                    <span className="text-sm text-indigo-700 bg-white px-2 py-0.5 rounded border border-indigo-100 shadow-sm">
                      {formData.startTime || '--:--'} - {formData.endTime || '--:--'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </form>
        </div>
      </div>
    </AppLayout>
  );
};

export default AddSchedule;
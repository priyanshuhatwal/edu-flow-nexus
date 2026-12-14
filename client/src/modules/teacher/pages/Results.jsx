import React, { useState } from 'react';
import AppLayout from '../../../shared/layout/AppLayout';
import { 
  LuFilePlus, 
  LuDownload, 
  LuGraduationCap, 
  LuSearch,
  LuLayoutGrid,
  LuList,
  LuChevronRight
} from "react-icons/lu";
import { Link } from 'react-router-dom';

const Results = () => {
  const [viewType, setViewType] = useState('list');

  const subjects = [
    { id: 1, name: 'Advanced Mathematics', code: 'MT-402', teacher: 'Dr. Sarah Chen', status: 'Published' },
    { id: 2, name: 'Quantum Physics', code: 'PH-109', teacher: 'Prof. James Wilson', status: 'Pending' },
    { id: 3, name: 'Data Structures', code: 'CS-201', teacher: 'Engr. Alex Rivera', status: 'Published' },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-4 md:p-8 font-sans bg-[#F9FAFB] min-h-screen">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
              <LuGraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-gray-900 leading-tight">Exam Management</h1>
              <p className="text-gray-500 text-sm font-medium">Record and publish student performance</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* MAIN ACTION BUTTONS */}
            <Link to="/teacher/addMarks" className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-indigo-600 bg-white border-2 border-indigo-50 rounded-xl hover:border-indigo-100 hover:bg-indigo-50 transition-all active:scale-95 shadow-sm">
              
              Add Marks
            </Link>
            <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-95">
              <LuFilePlus className="w-4 h-4" />
              Add Result
            </button>
          </div>
        </div>

        {/* TOOLBAR */}
        <div className="bg-white p-3 rounded-2xl border border-gray-200 shadow-sm mb-6 flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Filter by subject or teacher..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm outline-none"
            />
          </div>
          
          <div className="flex items-center bg-gray-50 p-1 rounded-xl self-start">
            <button 
              onClick={() => setViewType('list')}
              className={`p-2 rounded-lg transition-all ${viewType === 'list' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400'}`}
            >
              <LuList className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewType('grid')}
              className={`p-2 rounded-lg transition-all ${viewType === 'grid' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400'}`}
            >
              <LuLayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* SUBJECT TABLE */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-[11px] font-black text-gray-400 uppercase tracking-[0.1em]">Subject Details</th>
                <th className="px-6 py-4 text-[11px] font-black text-gray-400 uppercase tracking-[0.1em]">Status</th>
                <th className="px-6 py-4 text-[11px] font-black text-gray-400 uppercase tracking-[0.1em] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {subjects.map((subject) => (
                <tr key={subject.id} className="group hover:bg-gray-50/50 transition-all">
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">{subject.name}</span>
                      <span className="text-xs text-gray-400 font-medium">{subject.code} • {subject.teacher}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      subject.status === 'Published' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {subject.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-end gap-2">
                      {/* QUICK ACTION ROW BUTTONS */}
                      <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-gray-600 hover:text-indigo-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-gray-100">
            
                        Add Marks
                      </button>
                      <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-all shadow-md shadow-indigo-100">
                        <LuFilePlus className="w-3.5 h-3.5" />
                        Result
                      </button>
                      <button className="p-1.5 text-gray-300 hover:text-gray-600 transition-colors">
                        <LuChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="p-4 bg-gray-50/50 border-t border-gray-100 flex justify-center">
            <button className="text-sm font-bold text-gray-400 hover:text-indigo-600 transition-colors">
              View All Semester Records
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Results;
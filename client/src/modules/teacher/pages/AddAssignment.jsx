// src/pages/teacher/NewAssignment.jsx
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen, Calendar, FileText, Upload, X, Check, Clock,
  Info, AlertCircle, FileUp, Save, Eye, Pencil
} from 'lucide-react';
import AppLayout from '../../../shared/layout/AppLayout';
import api from '../../../api/axiosInstance';
// import { AuthContext } from '../../../context/AuthContext'; // uncomment if needed

const NewAssignment = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    classGrade: '',
    description: '',
    dueDate: '',
    totalMarks: '',
    attachment: null,
    instructions: '',
    isPublished: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [filePreview, setFilePreview] = useState(null);
  const [teacherData, setTeacherData] = useState(null);


  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const res = await api.get('/dashboard/teacher/stats');
        setTeacherData(res.data?.data)
      } catch (error) {
        console.error(error);

      }
    }

    fetchTeacherData()
  }, [])



  if (teacherData) {
    formData.subject = teacherData.subject
    formData.classGrade = teacherData.assignedClass
  }


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, attachment: file }));
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => setFilePreview(reader.result);
        reader.readAsDataURL(file);
      } else {
        setFilePreview(null);
      }
    }
  };

  const removeFile = () => {
    setFormData(prev => ({ ...prev, attachment: null }));
    setFilePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.subject) newErrors.subject = 'Subject is required';
    if (!formData.classGrade) newErrors.classGrade = 'Class is required';
    if (!formData.dueDate) newErrors.dueDate = 'Due date is required';
    if (formData.totalMarks && (Number(formData.totalMarks) <= 0 || isNaN(Number(formData.totalMarks)))) {
      newErrors.totalMarks = 'Enter a valid positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const submitData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'attachment' && value) {
          submitData.append('attachment', value);
        } else if (value !== null && value !== undefined) {
          submitData.append(key, value);
        }
      });

      // Example API call (uncomment when ready)
      const response = await api.post('/assingment/createAssingment', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      console.log(response);


      console.log('Submitting assignment:', Object.fromEntries(submitData));

      alert('Assignment created successfully!');
      navigate('/teacher/assignments');
    } catch (error) {
      console.error('Assignment creation failed:', error);
      alert('Failed to create assignment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <BookOpen className="h-6 w-6 text-indigo-600" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Create Assignment
              </h1>
            </div>
            <button
              onClick={() => navigate(-1)}
              className="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </header>

        {/* Form */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Assignment Details */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-5 bg-gradient-to-r from-indigo-50 to-purple-50 border-b">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-indigo-600" />
                  Assignment Information
                </h2>
              </div>

              <div className="p-6 space-y-6">
                {/* Title */}
                <div className="relative">
                  <input
                    id="title"
                    name="title"
                    type="text"
                    value={formData.title}
                    onChange={handleChange}
                    className="peer w-full px-4 pt-6 pb-2 border border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white/50 backdrop-blur-sm transition-all"
                    placeholder=" "
                  />
                  <label
                    htmlFor="title"
                    className={`absolute left-4 transition-all duration-200 pointer-events-none text-sm ${formData.title || errors.title
                      ? 'top-2 text-xs text-indigo-600'
                      : 'top-4 text-gray-500'
                      }`}
                  >
                    Assignment Title <span className="text-red-500">*</span>
                  </label>
                  {errors.title && (
                    <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                      <AlertCircle size={14} /> {errors.title}
                    </p>
                  )}
                </div>

                {/* Subject | Class | Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.subject}
                      disabled
                      className="w-full px-4 py-3 rounded-xl 
          text-gray-900 
         border border-gray-700 
         cursor-not-allowed 
         opacity-60"
                    />

                    {errors.subject && <p className="mt-1.5 text-sm text-red-600">{errors.subject}</p>}
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      value={formData.classGrade}
                      disabled
                      className="w-full px-4 py-3 rounded-xl 
          text-gray-900 
         border border-gray-700 
         cursor-not-allowed 
         opacity-60"
                    />
                  </div>


                  <div className="relative">
                    <input
                      type="datetime-local"
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-indigo-500 bg-white"
                    />
                    <Calendar className="absolute right-3 top-3.5 h-5 w-5 text-gray-400 pointer-events-none" />
                    {errors.dueDate && <p className="mt-1.5 text-sm text-red-600">{errors.dueDate}</p>}
                  </div>

                </div>

                {/* Due Date + Marks */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


                  <div className="relative">
                    <input
                      type="number"
                      name="totalMarks"
                      value={formData.totalMarks}
                      onChange={handleChange}
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-indigo-500 bg-white"
                      placeholder="Total Marks (optional)"
                    />
                    {errors.totalMarks && <p className="mt-1.5 text-sm text-red-600">{errors.totalMarks}</p>}
                  </div>
                </div>
              </div>
            </section>

            {/* Description */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-5 bg-gradient-to-r from-indigo-50 to-purple-50 border-b">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <Pencil className="h-5 w-5 text-indigo-600" />
                  Content & Questions
                </h2>
              </div>
              <div className="p-6 space-y-6">
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={7}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-indigo-500 resize-y min-h-[140px] font-medium"
                  placeholder="Write assignment description, questions, problems, or tasks here..."
                />

                <textarea
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-indigo-500 bg-gray-50/50 text-sm resize-y"
                  placeholder="Additional instructions, format requirements, resources allowed, etc. (optional)"
                />
              </div>
            </section>

            {/* Attachment & Publish */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-5 bg-gradient-to-r from-indigo-50 to-purple-50 border-b">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <FileUp className="h-5 w-5 text-indigo-600" />
                  Resources & Visibility
                </h2>
              </div>

              <div className="p-6 space-y-8">
                {/* File Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Attach Reference Material (optional)
                  </label>

                  {!formData.attachment ? (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-indigo-400 hover:bg-indigo-50/30 transition-all cursor-pointer group"
                    >
                      <Upload className="mx-auto h-10 w-10 text-gray-400 group-hover:text-indigo-500 transition-colors" />
                      <p className="mt-3 text-sm font-medium text-gray-700">
                        <span className="text-indigo-600 font-semibold">Click to upload</span> or drag & drop
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        PDF, DOCX, PNG, JPG • Max 10MB
                      </p>
                      <input
                        ref={fileInputRef}
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="flex items-center gap-3">
                        {filePreview ? (
                          <img src={filePreview} alt="preview" className="h-12 w-12 object-cover rounded" />
                        ) : (
                          <FileText className="h-10 w-10 text-indigo-500" />
                        )}
                        <div>
                          <p className="font-medium text-gray-900">{formData.attachment.name}</p>
                          <p className="text-xs text-gray-500">
                            {(formData.attachment.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={removeFile}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Publish */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <div className="relative">
                      <input
                        type="checkbox"
                        name="isPublished"
                        checked={formData.isPublished}
                        onChange={handleChange}
                        className="peer sr-only"
                      />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-indigo-600 transition-colors"></div>
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all peer-checked:translate-x-5"></div>
                    </div>
                    <div>
                      <span className="font-medium text-gray-900 block">Publish immediately</span>
                      <span className="text-sm text-gray-500">
                        {formData.isPublished
                          ? "Visible to students right away"
                          : "Save as draft – publish later"}
                      </span>
                    </div>
                  </label>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => navigate(-1)}
                      className="px-6 py-2.5 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 font-medium transition-colors"
                      disabled={isSubmitting}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`px-8 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl font-medium shadow-md hover:shadow-lg hover:from-indigo-700 hover:to-indigo-800 transition-all flex items-center gap-2 min-w-[160px] justify-center ${isSubmitting ? 'opacity-80 cursor-not-allowed' : ''
                        }`}
                    >
                      {isSubmitting ? (
                        <>
                          <Clock size={18} className="animate-spin" />
                          Creating...
                        </>
                      ) : formData.isPublished ? (
                        <>
                          <Eye size={18} />
                          Publish Assignment
                        </>
                      ) : (
                        <>
                          <Save size={18} />
                          Save Assignment
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </form>
        </main>
      </div>
    </AppLayout>
  );
};

export default NewAssignment;
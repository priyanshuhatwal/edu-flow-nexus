import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../../../api/axiosInstance";
import {
  Users,
  CheckCircle,
  XCircle,
  ArrowLeft,
  AlertTriangle,
  Phone,
  Activity,
  Search,
} from "lucide-react";
import AppLayout from "../../../../../shared/layout/AppLayout";

const StudentPaymentCheckPage = () => {
  const [students, setStudents] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Fetch students on mount
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get("/students/getstudentDetails");
        setStudents(res.data.data || []);
        console.log("Fetched students:", res.data);
      } catch (err) {
        console.error("Failed to fetch students:", err);
        setError("Failed to load students. Please try again.");
      }
    };
    fetchStudents();
  }, []);

  const handleCheckPayments = async () => {
    if (!selectedUser) {
      setError("Please select a student to check payments.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/payments/student/${selectedUser.id}`);
      setPayments(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch payments.");
      setPayments([]);
    } finally {
      setLoading(false);
    }
  };

  const UserSelect = ({ users, onSelect }) => (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-gray-900 mb-2">
        Select Student
      </label>
      <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-xl p-3 bg-gradient-to-b from-gray-50 to-white shadow-sm">
        {users.length === 0 ? (
          <div className="text-center py-8">
            <Users size={32} className="mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">No students found</p>
          </div>
        ) : (
          users.slice(0, 10).map((user, index) => {
            const userName = user.user?.name || user.name || "Unknown";
            const userDetail = user.user?.class || "No Class";

            // Safe key: prefer user.id, fallback to index-based unique key
            const key = user.user?.id ? user.user?.id : `student-list-item-${index}-${userName}`;

            return (
              <button
                key={key}
                onClick={() => onSelect(user)}
                className={`group w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 ${
                  selectedUser?.id === user.user?.id
                    ? "bg-blue-50 border-2 border-blue-200 shadow-md"
                    : "hover:bg-gray-50 hover:border hover:border-gray-200"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-semibold text-sm ${
                    selectedUser?.id === user.id
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-700 group-hover:bg-gray-200"
                  }`}
                >
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-gray-900 truncate">{userName}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{userDetail}</p>
                  {user.phone && (
                    <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                      <Phone size={10} /> {user.phone}
                    </p>
                  )}
                </div>
                {selectedUser?.id === user.id && (
                  <CheckCircle size={18} className="text-blue-500 ml-auto" />
                )}
              </button>
            );
          })
        )}
      </div>
      {users.length > 10 && (
        <p className="text-xs text-gray-500 text-center">
          Showing first 10 students.{" "}
          <button className="text-blue-600 hover:underline font-medium">View All</button>
        </p>
      )}
    </div>
  );

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "paid":
        return <CheckCircle size={16} className="text-green-500" />;
      case "pending":
        return <AlertTriangle size={16} className="text-orange-500" />;
      case "overdue":
        return <XCircle size={16} className="text-red-500" />;
      default:
        return <Activity size={16} className="text-gray-500" />;
    }
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/payment-records")}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Student Payment Check
            </h1>
            <p className="text-gray-600 mt-1">View and verify student fee payments</p>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-xl p-6 lg:p-8">
          <div className="text-center mb-8">
            <Users size={56} className="mx-auto mb-4 text-blue-500" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Student Payment History</h2>
            <p className="text-gray-600 max-w-md mx-auto">
              Select a student to view their payment records
            </p>
          </div>

          {/* User Selection */}
          <UserSelect users={students} onSelect={setSelectedUser} />

          {/* Check Button */}
          <div className="mt-6">
            <button
              onClick={handleCheckPayments}
              disabled={loading || !selectedUser}
              className="w-full group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white" />
                  Loading Payments...
                </>
              ) : (
                <>
                  <Search size={22} />
                  Check Payments for{" "}
                  {selectedUser?.name || selectedUser?.fullName || "Selected Student"}
                </>
              )}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 flex items-center gap-3 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
              <AlertTriangle size={18} className="text-red-600 flex-shrink-0" />
              <span className="text-sm text-red-800">{error}</span>
            </div>
          )}

          {/* Payments Table */}
          {payments.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment History</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-200 rounded-xl overflow-hidden">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Date
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Amount
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Method
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Status
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment, index) => {
                      const rowKey = payment.id || payment._id || `payment-row-${index}`;

                      return (
                        <tr key={rowKey} className="hover:bg-gray-50">
                          <td className="border border-gray-200 px-4 py-3 text-sm text-gray-700">
                            {payment.date
                              ? new Date(payment.date).toLocaleDateString()
                              : "—"}
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-sm text-gray-700 font-medium">
                            ₹{parseFloat(payment.amount || 0).toLocaleString()}
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-sm text-gray-700 capitalize">
                            {payment.method || "—"}
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-sm text-gray-700 flex items-center gap-2">
                            {getStatusIcon(payment.status)}
                            <span className="capitalize">{payment.status || "Unknown"}</span>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-sm text-gray-700">
                            {payment.description || "N/A"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {selectedUser && payments.length === 0 && !loading && !error && (
            <div className="mt-8 text-center py-8">
              <CheckCircle size={32} className="mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">No payments found for this student.</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default StudentPaymentCheckPage;
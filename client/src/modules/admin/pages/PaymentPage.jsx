import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, User, ArrowLeft } from "lucide-react";
import AppLayout from "../../../shared/layout/AppLayout";

const PaymentCheckPage = () => {
  const navigate = useNavigate();

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate("/dashboard")} 
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Admin Payment Check
            </h1>
            <p className="text-gray-600 mt-1">Select payment type to check</p>
          </div>
        </div>

        {/* Two Buttons */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-xl p-6 lg:p-8 text-center">
          <div className="space-y-4">
            <button
              onClick={() => navigate("/payments/check/student")}
              className="w-full group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <Users size={22} />
              Check Student Payments
            </button>
            <button
              onClick={() => navigate("/payments/check/teacher")}
              className="w-full group relative overflow-hidden bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl hover:from-purple-700 hover:to-purple-800 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <User size={22} />
              Check Teacher Payments
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default PaymentCheckPage;
import React, { useEffect, useState } from "react";
import AppLayout from "../../../shared/layout/AppLayout";
import {
  Plus,
  IndianRupee,
  Trash2,
  AlertCircle,
  Edit,
  Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../../api/axiosInstance";
import toast, { Toaster } from "react-hot-toast";

export default function ClassFeeStructure() {
  const [classFees, setClassFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeeRecords = async () => {
      try {
        const res = await api.get("/fees/classFeeRecords");
        if (res.data?.success) {
          setClassFees(res.data.data || []);
        } else {
          throw new Error("Failed to load fee records");
        }
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong");
        toast.error("Failed to load fee records");
      } finally {
        setLoading(false);
      }
    };
    fetchFeeRecords();
  }, []);

  const calculateTotalFee = (feeDetails = []) =>
    feeDetails.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

  const handleDelete = async (feeId) => {
    if (!feeId) {
      toast.error("Invalid fee ID");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this fee item?")) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await api.delete(`/fees/classFeeRecords/${feeId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Remove the deleted fee from the correct class group
      setClassFees((prev) =>
        prev.map((group) => ({
          ...group,
          feeDetails: group.feeDetails?.filter((fee) => fee._id !== feeId) || [],
        }))
      );

      toast.success("Fee item deleted successfully");
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Failed to delete fee item");
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-[70vh] bg-gradient-to-br from-gray-50 to-white">
          <div className="flex flex-col items-center gap-5">
            <div className="relative">
              <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
              <div className="absolute inset-0 w-12 h-12 border-2 border-indigo-100 rounded-full animate-ping"></div>
            </div>
            <p className="text-gray-600 text-lg font-medium">
              Loading fee structures...
            </p>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (error) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-[70vh] bg-gradient-to-br from-gray-50 to-white">
          <div className="bg-white border border-red-200 rounded-2xl p-10 max-w-md text-center shadow-xl">
            <AlertCircle className="mx-auto text-red-500 mb-5" size={56} />
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Something went wrong
            </h2>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <Toaster position="top-center" reverseOrder={false} />

      <div className="p-6 md:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Class Fee Structures
            </h1>
            <p className="mt-2 text-gray-600">
              Manage fee details for each class efficiently
            </p>
          </div>
          <Link
            to="/admin/createFee"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
                       text-white font-medium rounded-xl shadow-lg hover:shadow-xl
                       transition-all duration-200 transform hover:-translate-y-0.5"
          >
            <Plus size={20} />
            Add New Fee Structure
          </Link>
        </div>

        {/* Content */}
        {classFees.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center shadow-lg">
            <div className="w-24 h-24 mx-auto mb-6 bg-indigo-100 rounded-full flex items-center justify-center">
              <Plus className="w-12 h-12 text-indigo-600" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              No fee structures found
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Get started by adding your first class fee structure
            </p>
            <Link
              to="/admin/createFee"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
                         text-white rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <Plus size={20} />
              Create Fee Structure
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {classFees.map(({ _id, classDetails, feeDetails }) => {
              const className =
                `${classDetails?.name || ""} ${classDetails?.section || ""}`.trim() ||
                "Unknown Class";

              return (
                <div
                  key={_id}
                  className="group bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-2xl
                            transition-all duration-300 overflow-hidden flex flex-col h-full
                            hover:border-indigo-300 hover:scale-[1.01] bg-gradient-to-b from-white to-gray-50"
                >
                  {/* Header */}
                  <div className="px-6 pt-6 pb-4 bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h2 className="text-xl font-semibold text-gray-900 truncate">
                          {className}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                          {feeDetails?.length || 0} fee item
                          {feeDetails?.length !== 1 ? "s" : ""}
                        </p>
                      </div>
                      <Link
                        to={`/editFee/${_id}`}
                        className="p-2.5 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors ml-3"
                        title="Edit entire class fee structure"
                      >
                        <Edit size={18} className="text-blue-700" />
                      </Link>
                    </div>
                  </div>

                  {/* Fee Items */}
                  <div className="flex-1 px-6 py-6 overflow-auto max-h-80">
                    {feeDetails?.length === 0 ? (
                      <p className="text-gray-500 italic text-center py-12">
                        No fees added yet
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {feeDetails.map((fee) => (
                          <div
                            key={fee._id}
                            className="flex justify-between items-center py-4 px-4 bg-white rounded-xl
                                       border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200
                                       group/item"
                          >
                            <div className="flex-1 min-w-0">
                              <p className="text-gray-800 font-semibold truncate">
                                {fee.feeType}
                              </p>
                              <p className="text-sm text-gray-500 mt-0.5">
                                {fee.feeTime}
                              </p>
                            </div>

                            <div className="flex items-center gap-4 ml-4 flex-shrink-0">
                              <div className="text-emerald-600 font-bold flex items-center gap-1 text-lg min-w-[90px] justify-end">
                                <IndianRupee size={18} />
                                {Number(fee.amount).toLocaleString()}
                              </div>

                              <div className="flex gap-1.5">
                                <Link
                                  to={`/editFeeItem/${fee._id}`}
                                  className="p-2.5 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors flex items-center justify-center"
                                  title="Edit this fee"
                                >
                                  <Edit size={16} className="text-blue-700" />
                                </Link>
                                <button
                                  onClick={() => handleDelete(fee._id)}
                                  className="p-2.5 bg-red-100 hover:bg-red-200 rounded-lg transition-colors flex items-center justify-center"
                                  title="Delete this fee"
                                >
                                  <Trash2 size={16} className="text-red-700" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Total */}
                  <div className="px-6 py-5 bg-gradient-to-r from-emerald-50 to-green-50 border-t border-gray-100 mt-auto">
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span className="text-gray-700">Total Fee</span>
                      <span className="text-emerald-700 flex items-center gap-1.5">
                        <IndianRupee size={20} />
                        {calculateTotalFee(feeDetails).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
import mongoose from "mongoose";

const AssignmentSchema = new mongoose.Schema({
  classId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Class', 
    required: true 
  },
  teacherId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',  
    required: true 
  },
  periodNumber: { 
    type: Number, 
    required: true,
    min: 1,
    max: 8
  },
  time: { 
    type: String, // Stored as HH:mm from the time input
    required: true 
  },
}, { timestamps: true });



const assingmentTeacher = mongoose.model('AssignmentTeacher', AssignmentSchema);

export default assingmentTeacher
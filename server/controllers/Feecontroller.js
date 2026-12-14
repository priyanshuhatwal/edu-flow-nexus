import feeStructureModel from "../models/feeStructure.js";
import Classmodel from "../models/Class.js";

/**
 * CREATE FEE STRUCTURE
 * POST /api/fee/feeStructure
 */
export const addFeeStructure = async (req, res) => {
  try {
    const fee = await feeStructureModel.create(req.body);

    res.status(201).json({
      success: true,
      data: fee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * GET ALL CLASS FEE RECORDS (GROUPED BY CLASS)
 * GET /api/fee/classFeeRecords
 */
export const classFeeRecords = async (req, res) => {
  try {
    const feeStructures = await feeStructureModel.find();

    const classIds = [
      ...new Set(feeStructures.map((f) => f.classId.toString())),
    ];

    const classes = await Classmodel.find({ _id: { $in: classIds } });

    const classMap = {};
    classes.forEach((cls) => {
      classMap[cls._id.toString()] = cls;
    });

    const result = classIds.map((classId) => ({
      classDetails: classMap[classId],
      feeDetails: feeStructures.filter(
        (f) => f.classId.toString() === classId
      ),
    }));

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * GET FEE RECORDS BY CLASS ID
 * GET /api/fee/classFeeRecords/:classId
 */
export const getClassFeeById = async (req, res) => {
  try {
    const { id } = req.params;

    const fees = await feeStructureModel.find({ classId: id });

    if (!fees.length) {
      return res.status(404).json({
        success: false,
        message: "No fee records found for this class",
      });
    }

    res.status(200).json({
      success: true,
      data: fees,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * DELETE FEE BY FEE ID
 * DELETE /api/fee/classFeeRecords/:feeId
 */
export const deleteFeeById = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedFee = await feeStructureModel.findByIdAndDelete(id);

    if (!deletedFee) {
      return res.status(404).json({
        success: false,
        message: "Fee structure not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Fee structure deleted successfully",
      data: deletedFee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

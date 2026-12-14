import express from "express";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";
import {
  addFeeStructure,
  classFeeRecords,
  getClassFeeById,
  deleteFeeById,
} from "../controllers/feeController.js";

const feeRouter = express.Router();

feeRouter.post(
  "/feeStructure",
  protect,
  authorizeRoles("admin"),
  addFeeStructure
);

feeRouter.get(
  "/classFeeRecords",
  protect,
  authorizeRoles("admin"),
  classFeeRecords
);

feeRouter.get(
  "/classFeeRecords/:id",
  protect,
  authorizeRoles("admin"),
  getClassFeeById
);

feeRouter.delete(
  "/classFeeRecords/:id",
  protect,
  authorizeRoles("admin"),
  deleteFeeById
);

export default feeRouter;

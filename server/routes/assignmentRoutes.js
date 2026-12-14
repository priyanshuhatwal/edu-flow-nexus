import express from "express";
import { createAssignment, getAllAssignments, getSingleAssignment} from "../controllers/assignmentController.js";
import uploadAssignment from "../middlewares/upload.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const assingmentRoute = express.Router();

assingmentRoute.post(
    "/createAssingment",
    protect,
    authorizeRoles("teacher"),
    uploadAssignment.single("attachment"),
    createAssignment
);
assingmentRoute.get(
    "/all",
    protect,
    authorizeRoles("teacher"),
    uploadAssignment.single("attachment"),
    getAllAssignments
);
assingmentRoute.get(
    "/:id",
    protect,
    authorizeRoles("teacher"),
    uploadAssignment.single("attachment"),
    getSingleAssignment
);

export default assingmentRoute;


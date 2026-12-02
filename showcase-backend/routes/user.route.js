import express from "express";
import { getAllUsers } from "../controller/user.controller.js";
import { authenticate } from "../middleware/authenticate.middleware.js";
import { authorize } from "../middleware/roles.middleware.js";

const router = express.Router();

router.get("/", authenticate, authorize("admin"), getAllUsers);

export default router;

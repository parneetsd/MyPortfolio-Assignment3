import express from "express";
import {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser,
    deleteAllUsers
} from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", createUser);

router.use(authMiddleware);
router.use(adminMiddleware);

router.get("/", getUsers);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);
router.delete("/", deleteAllUsers);

export default router;
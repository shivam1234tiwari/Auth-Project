import express from "express";
// create a router to access express all properties
const router = express.Router();
// i will import controllers 
import {
    registerUser,
    loginUser,
    getProfile,
    getUsers,
    updateUser,
    deleteUser
} from "../controllers/authController.js";
// protect routes for authentication person to access it
import protect from "../middleware/authMiddleware.js";

// Public Routes register/login 
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected Routes they will access only registed or login user other wise no access
router.get("/profile", protect, getProfile);
router.get("/users", protect, getUsers);
router.put("/users/:id", protect, updateUser);
router.delete("/users/:id", protect, deleteUser);

export default router;
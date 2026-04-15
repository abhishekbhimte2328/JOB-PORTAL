import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { 
    getAdminJobs, 
    getAllJobs, 
    getJobById, 
    postJob 
} from "../controllers/job.controller.js";

const router = express.Router();

// Apply `isAuthenticated` middleware globally
router.use(isAuthenticated);

// Routes
router.route("/post").post(postJob); // For posting a new job
router.route("/get").get(getAllJobs); // For getting all jobs
router.route("/getadminjobs").get(getAdminJobs); // For getting admin-specific jobs
router.route("/get/:id").get(getJobById); // For getting a specific job by ID

export default router;

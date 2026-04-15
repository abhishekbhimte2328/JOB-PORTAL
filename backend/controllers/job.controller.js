
// import { Company } from "../models/company.model.js";
// import { Job } from "../models/job.model.js";

// // POST a new job
// export const postJob = async (req, res) => {
//     try {
//         const {
//             title,
//             description,
//             requirements,
//             salary,
//             location,
//             jobType,
//             experience,
//             position,
//             companyId,
//         } = req.body;

//         const userId = req.id;

//         // Validate required fields
//         if (
//             !title ||
//             !description ||
//             !requirements ||
//             salary == null ||
//             !location ||
//             !jobType ||
//             experience == null ||
//             position == null ||
//             !companyId
//         ) {
//             return res.status(400).json({
//                 message: "All required fields must be provided",
//                 success: false,
//             });
//         }

//         // Ensure requirements are an array
//         const processedRequirements = Array.isArray(requirements)
//             ? requirements
//             : requirements.split(",").map((req) => req.trim());

//         // Ensure salary is a valid number
//         const parsedSalary = parseFloat(salary);
//         if (isNaN(parsedSalary) || parsedSalary < 0) {
//             return res.status(400).json({
//                 message: "Salary must be a positive number",
//                 success: false,
//             });
//         }

//         // Check if the company exists
//         const company = await Company.findById(companyId);
//         if (!company) {
//             return res.status(404).json({
//                 message: "Company not found",
//                 success: false,
//             });
//         }

//         // Create the job
//         const job = await Job.create({
//             title,
//             description,
//             requirements: processedRequirements,
//             salary: parsedSalary,
//             location,
//             jobType,
//             experienceLevel: experience,
//             position,
//             company: companyId,
//             created_by: userId,
//         });

//         return res.status(201).json({
//             message: "New Job created successfully.",
//             job,
//             success: true,
//         });
//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({
//             message: "An error occurred while creating the job",
//             success: false,
//             error: error.message,
//         });
//     }
// };

// // GET all jobs with optional keyword filtering
// export const getAllJobs = async (req, res) => {
//     try {
//         const keyword = req.query.keyword || "";
//         const query = {
//             $or: [
//                 { title: { $regex: keyword, $options: "i" } },
//                 { description: { $regex: keyword, $options: "i" } },
//             ],
//         };

//         const jobs = await Job.find(query)
//             .populate({ path: "company", select: "name _id" })
//             .sort({ createdAt: -1 });

//         if (!jobs || jobs.length === 0) {
//             return res.status(404).json({
//                 message: "No jobs found.",
//                 success: false,
//             });
//         }

//         return res.status(200).json({
//             jobs,
//             success: true,
//         });
//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({
//             message: "An error occurred while fetching jobs",
//             success: false,
//             error: error.message,
//         });
//     }
// };

// // GET a job by ID
// export const getJobById = async (req, res) => {
//     try {
//         const jobId = req.params.id;

//         if (!jobId) {
//             return res.status(400).json({
//                 message: "Job ID is required",
//                 success: false,
//             });
//         }

//         const job = await Job.findById(jobId).populate({
//             path: "applications",
//             select: "applicantName status",
//         });

//         if (!job) {
//             return res.status(404).json({
//                 message: "Job not found.",
//                 success: false,
//             });
//         }

//         return res.status(200).json({
//             job,
//             success: true,
//         });
//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({
//             message: "sani dev",
//             success: false,
//             error: error.message,
//         });
//     }
// };

// // GET jobs created by the admin
// export const getAdminJobs = async (req, res) => {
//     try {
//         const adminId = req.id;

//         const jobs = await Job.find({ created_by: adminId })
//             .populate({ path: "company", select: "name _id" })
//             .sort({ createdAt: -1 });

//         if (!jobs || jobs.length === 0) {
//             return res.status(404).json({
//                 message: "No jobs found.",
//                 success: false,
//             });
//         }

//         return res.status(200).json({
//             jobs,
//             success: true,
//         });
//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({
//             message: "An error occurred while fetching jobs",
//             success: false,
//             error: error.message,
//         });
//     }
// };
import { Company } from "../models/company.model.js";
import { Job } from "../models/job.model.js";

// POST a new job
export const postJob = async (req, res) => {
    try {
        const {
            title,
            description,
            requirements,
            salary,
            location,
            jobType,
            experience,
            position,
            companyId,
        } = req.body;

        const userId = req.id;
        if (!userId) {
            return res.status(403).json({
                message: "Unauthorized access",
                success: false,
            });
        }

        // Validate required fields
        if (
            !title ||
            !description ||
            !requirements ||
            salary == null ||
            !location ||
            !jobType ||
            experience == null ||
            position == null ||
            !companyId
        ) {
            return res.status(400).json({
                message: "All required fields must be provided",
                success: false,
            });
        }

        // Ensure requirements are an array
        const processedRequirements = Array.isArray(requirements)
            ? requirements
            : requirements.trim() !== ""
            ? requirements.split(",").map((req) => req.trim())
            : [];

        // Ensure salary is a valid number
        const parsedSalary = parseFloat(salary);
        if (isNaN(parsedSalary) || parsedSalary <= 0) {
            return res.status(400).json({
                message: "Salary must be greater than zero",
                success: false,
            });
        }

        // Check if the company exists
        const company = await Company.findById(companyId);
        if (!company) {
            return res.status(404).json({
                message: "Company not found",
                success: false,
            });
        }

        // Create the job
        const job = await Job.create({
            title,
            description,
            requirements: processedRequirements,
            salary: parsedSalary,
            location,
            jobType,
            experienceLevel: experience,
            position,
            company: companyId,
            created_by: userId,
        });

        return res.status(201).json({
            message: "New Job created successfully.",
            job,
            success: true,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "An error occurred while creating the job",
            success: false,
            error: error.message,
        });
    }
};

// GET all jobs with optional keyword filtering
export const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const query = keyword
            ? { $text: { $search: keyword } }
            : {};

        const jobs = await Job.find(query)
            .populate({ path: "company", select: "name _id" })
            .sort({ createdAt: -1 });

        if (!jobs || jobs.length === 0) {
            return res.status(404).json({
                message: "No jobs found.",
                success: false,
            });
        }

        return res.status(200).json({
            jobs,
            success: true,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "An error occurred while fetching jobs",
            success: false,
            error: error.message,
        });
    }
};

// GET a job by ID
export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;

        if (!jobId) {
            return res.status(400).json({
                message: "Job ID is required",
                success: false,
            });
        }

        const job = await Job.findById(jobId).populate({
            path: "applications",
            select: "applicantName status",
        });

        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false,
            });
        }

        return res.status(200).json({
            job,
            success: true,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "An error occurred while fetching the job",
            success: false,
            error: error.message,
        });
    }
};

// GET jobs created by the admin
export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        if (!adminId) {
            return res.status(403).json({
                message: "Unauthorized access",
                success: false,
            });
        }

        const jobs = await Job.find({ created_by: adminId })
            .populate({ path: "company", select: "name _id" })
            .sort({ createdAt: -1 });

        if (!jobs || jobs.length === 0) {
            return res.status(404).json({
                message: "No jobs found.",
                success: false,
            });
        }

        return res.status(200).json({
            jobs,
            success: true,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "An error occurred while fetching jobs",
            success: false,
            error: error.message,
        });
    }
};

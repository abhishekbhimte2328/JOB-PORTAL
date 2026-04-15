
import { Application } from "../models/application.model.js";

import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Job description is required"],
      trim: true,
    },
    requirements: {
      type: [String], // Changed to an array of strings for flexibility
      default: [], // Default to an empty array
    },
    salary: {
      type: Number,
      required: [true, "Salary is required"],
      min: [0, "Salary must be a positive number"], // Added validation for positive salary
    },
    experienceLevel: {
      type: Number,
      required: [true, "Experience level is required"],
      min: [0, "Experience level must be a positive number"], // Added validation for positive numbers
    },
    location: {
      type: String,
      required: [true, "Job location is required"],
      trim: true,
    },
    jobType: {
      type: String,
      required: [true, "Job type is required"],
      enum: ["Full-time", "Part-time", "Contract", "Internship"], // Ensures jobType is one of the predefined options
    },
    position: {
      type: Number,
      required: [true, "Position count is required"],
      min: [1, "Position count must be at least 1"], // Ensure position count is at least 1
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company", // Corrected the case of the referenced model
      required: [true, "Company reference is required"],
    },
    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Creator reference is required"],
    },
    applications: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Application", // Corrected the field name to "applications" for clarity
      },
    ],
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt fields
);

export const Job = mongoose.model("Job", jobSchema);

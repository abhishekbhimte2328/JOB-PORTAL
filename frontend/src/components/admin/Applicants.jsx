

import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import ApplicantsTable from "./ApplicantsTable";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplicants } from "@/redux/applicationSlice";

const Applicants = () => {
  const params = useParams();
  const dispatch = useDispatch();
  const { applicants } = useSelector((store) => store.application);

  useEffect(() => {
    if (!params.id) return; // ✅ Prevent API call if `params.id` is undefined or missing

    const fetchAllApplicants = async () => {
      try {
        const res = await axios.get(
          `${APPLICATION_API_END_POINT}/${params.id}/applicants`,
          { withCredentials: true }
        );
        if (res.data.success) {
          dispatch(setAllApplicants(res.data.applicants || res.data.job)); // ✅ Ensured correct data path
        }
      } catch (error) {
        console.error("Error fetching applicants:", error.response?.data || error.message);
      }
    };

    fetchAllApplicants();
  }, [params.id, dispatch]); // ✅ Added `params.id` and `dispatch` to dependencies

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <h1 className="font-bold text-xl my-5">
          Applicants {applicants?.applications?.length || 0} {/* ✅ Improved fallback for undefined data */}
        </h1>
        <ApplicantsTable />
      </div>
    </div>
  );
};

export default Applicants;




// import React from "react";
// import {
//   Table,
//   TableBody,
//   TableCaption,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "../ui/table";
// import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
// import { MoreHorizontal } from "lucide-react";
// import { useSelector } from "react-redux";
// import { toast } from "sonner";
// import axios from "axios";
// import { APPLICATION_API_END_POINT } from "@/utils/constant";

// const shortListingStatus = ["Accepted", "Rejected"];
// const ApplicantsTable = () => {
//   const { applicants } = useSelector((state) => state.application);

//   const statusHandler = async (status, id) => {
//     try {
//       const res = await axios.post(
//         `${APPLICATION_API_END_POINT}/status/${id}/update`,
//         { status },
//         { withCredentials: true }
//       );
//       if (res.data.success) {
//         toast.success(res.data.message);
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || "An error occurred");
//     }
//   };

//   return (
//     <div>
//       <Table>
//         <TableCaption>A list of your recently applied users</TableCaption>
//         <TableHeader>
//           <TableRow>
//             <TableHead>Full Name</TableHead>
//             <TableHead>Email</TableHead>
//             <TableHead>Contact</TableHead>
//             <TableHead>Resume</TableHead>
//             <TableHead>Date</TableHead>
//             <TableHead className="text-right">Action</TableHead>
//           </TableRow>
//         </TableHeader>

//         <TableBody>
//           {applicants?.applications?.map((item) => (
//             <TableRow key={item._id}>
//               <TableCell>{item?.applicants?.fullname}</TableCell>
//               <TableCell>{item?.applicants?.email}</TableCell>
//               <TableCell>{item?.applicants?.phoneNumber}</TableCell>
//               <TableCell className="text-blue-600 cursor-pointer">
//                 <a
//                   href={item?.applicants?.profile?.resume}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   {item?.applicants?.profile?.resumeOriginalName}
//                 </a>
//               </TableCell>
//               <TableCell>{item?.applicants?.createdAt?.split("T")[0] || "N/A"}</TableCell>
//               <TableCell className="float-right cursor-pointer">
//                 <Popover>
//                   <PopoverTrigger>
//                     <MoreHorizontal />
//                   </PopoverTrigger>
//                   <PopoverContent>
//                     {shortListingStatus.map((status, index) => (
//                       <div onClick={() => statusHandler(status, item?._id)} key={index}>
//                         <span>{status}</span>
//                       </div>
//                     ))}
//                   </PopoverContent>
//                 </Popover>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </div>
//   );
// };

// export default ApplicantsTable;
import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { MoreHorizontal } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import { setAllApplicants } from "@/redux/applicationSlice"; // Added state update logic

const shortListingStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {
  const { applicants } = useSelector((state) => state.application);
  const dispatch = useDispatch();

  const statusHandler = async (status, id) => {
    try {
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/status/${id}/update`,
        { status },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message);

        // ✅ Update state to reflect status change
        const updatedApplications = applicants.applications.map((app) =>
          app._id === id ? { ...app, status } : app
        );

        dispatch(setAllApplicants({ ...applicants, applications: updatedApplications }));
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred");
    }
  };

  return (
    <div>
      <Table>
        <TableCaption>A list of your recently applied users</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Full Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Resume</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {(applicants?.applications || []).map((item) => (
            <TableRow key={item._id}>
              <TableCell>{item?.applicant?.fullname || "N/A"}</TableCell>
              <TableCell>{item?.applicant?.email || "N/A"}</TableCell>
              <TableCell>{item?.applicant?.phoneNumber || "N/A"}</TableCell>
              <TableCell className="text-blue-600 cursor-pointer">
                <a
                  href={item?.applicant?.profile?.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item?.applicant?.profile?.resumeOriginalName || "N/A"}
                </a>
              </TableCell>
              <TableCell>{item?.createdAt?.split("T")[0] || "N/A"}</TableCell>
              <TableCell className="float-right cursor-pointer">
                <Popover>
                  <PopoverTrigger>
                    <MoreHorizontal />
                  </PopoverTrigger>
                  <PopoverContent>
                    {shortListingStatus.map((status, index) => (
                      <div
                        onClick={() => statusHandler(status, item?._id)}
                        key={index}
                        className="cursor-pointer"
                      >
                        <span>{status}</span>
                      </div>
                    ))}
                  </PopoverContent>
                </Popover>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ApplicantsTable;


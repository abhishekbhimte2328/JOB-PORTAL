// import React, { useEffect } from "react";
// import Navbar from "./shared/Navbar";
// import Job from "./Job";
// import { useDispatch, useSelector } from "react-redux";
// import { setSearchedQuery } from "@/redux/jobSlice";
// import useGetAlljobs from "@/hooks/getAllJobs";

// const randomJobs = [1, 2, 3, 4];

// const Browse = () => {
//   useGetAlljobs();
//   const {allJobs}= useSelector(store=>store.Job);
//   const dispatch = useDispatch();
//   useEffect(()=>{
//     return()=>{
//       dispatch(setSearchedQuery(""));
//     }
//   },[])
//   return (
//     <div>
//       <Navbar />
//       <div className="max-w-7xl mx-auto my-10">
//         <h1 className="font-bold text-xl my-10">Search Result({allJobs.length})</h1>
//         <div className="grid grid-cols-3 gap-4 ">
//           {
//           allJobs.map((job) => {
//             return <Job key={job._id} job={job}/>;
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Browse;




import React, { useEffect } from "react";
import Navbar from "./shared/Navbar";
import Job from "./Job";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import useGetAlljobs from "@/hooks/getAllJobs";

const Browse = () => {
  useGetAlljobs();
  const { allJobs = [] } = useSelector(store => store.job); // Ensure proper reference
  const dispatch = useDispatch();

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, [dispatch]); // Added `dispatch` as a dependency for best practices

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto my-10">
        <h1 className="font-bold text-xl my-10">Search Result ({allJobs.length})</h1>
        <div className="grid grid-cols-3 gap-4">
          {allJobs.map((job) => (
            <Job key={job._id || job.id || Math.random()} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Browse;

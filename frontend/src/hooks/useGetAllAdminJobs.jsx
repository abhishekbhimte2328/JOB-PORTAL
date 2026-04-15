// import { setAllAdminJobs } from '@/redux/jobSlice';
// import axios from 'axios'
// import  { useEffect } from 'react'
// import { useDispatch } from 'react-redux'
// import { JOB_API_END_POINT } from '@/utils/constant';

// const useGetAllAdminjobs = () => {
//     const dispatch = useDispatch();
//   useEffect(()=> {
//     const fetchAllAdminJobs = async () =>{
//         try {
//             const res = await axios.get(`${JOB_API_END_POINT}/getadminjobs`,{withCredentials:true});
//             if(res.data.success){
//                 dispatch(setAllAdminJobs(res.data.jobs));
//             }
            
//         } catch (error) {
//             console.log(error);
//         }
//     }
//     fetchAllAdminJobs();
//   },[])
// }

// export default useGetAllAdminjobs


import { useState, useEffect } from 'react';
import { setAllAdminJobs } from '@/redux/jobSlice';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { JOB_API_END_POINT } from '@/utils/constant';

const useGetAllAdminJobs = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchAllAdminJobs = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/getadminjobs`, { withCredentials: true });
        if (res.data.success && isMounted) {
          dispatch(setAllAdminJobs(res.data.jobs));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchAllAdminJobs();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  return { loading, error }; // ✅ Return useful state
};

export default useGetAllAdminJobs;

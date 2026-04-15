import { setAllJobs } from '@/redux/jobSlice';
import axios from 'axios'
import  { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { COMPANY_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant';
import { setSingleCompany } from '@/redux/companySlice';

const useGetCompanyById = (comapanyId) => {
    const dispatch = useDispatch();
  useEffect(()=> {
    const fetchSingleCompany = async () =>{
        try {
            const res = await axios.get(`${COMPANY_API_END_POINT}/get/{comapanyId}`,{withCredentials:true});
            if(res.data.success){
                dispatch(setSingleCompany(res.data.comapany));
            }
            
        } catch (error) {
            console.log(error);
        }
    }
    fetchSingleCompany();
  },[comapanyId,dispatch])
}

export default useGetCompanyById



import React from 'react'
import { Badge } from './ui/badge'
import { Ghost } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const LatestJobCards=({job})=> {
  const navigate=useNavigate();
  return (
    <div onClick={()=>navigate(`/description/${job._id}`)}  className='p-5 rounded-nd shadow-xl bg-white border border-gray-100 cursor-pointer'>
       <div>
        <h1 className='font-medium text-lg'>{job?.company?.name}</h1>
        <p className='text-sm text-gray-500'></p>
       </div>
    <div>
      <h1 className='font-bold txt-lg my-2'>{job?.title}</h1>
      <p className='text-sm text-gray-600'>{job?.description}</p>
    </div>
    <div className='flex items-center gap-2 mt-4'>
        <Badge className={"text-blue-700 font-bold"} variant={Ghost}>{job?.position}</Badge>
        <Badge className={"text-[#F83002] font-bold"} variant={Ghost}>{job?.jobType}</Badge>
        <Badge className={"text-[#34105299] font-bold"} variant={Ghost}>{job?.salary}</Badge>



    </div>

    </div>
  )
}

export default LatestJobCards

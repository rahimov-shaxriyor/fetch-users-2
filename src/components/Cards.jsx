import React from 'react'
import useGetData from '../hooks/useGetData'
import { Link } from 'react-router-dom';

const Cards = () => {

  const {data, error, loading} = useGetData()
  
  console.log(data);
  
  if(loading){
    return <div className='flex justify-center'>
                <span className="loading loading-spinner loading-xl"></span>
           </div>
  }

  if(error){
    return <h1 className='text-center text-red-500'>{error}</h1>
  }
  
  return (
    <div>
        <h1 className='text-center text-[1.375rem] font-semibold mb-[1.875rem]'>Travel vloggers</h1>
        <ul className='grid grid-cols-4 gap-[1.5625rem] max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1'>
            {data && data.map(d=>(
                <li key={d.id} className='text-[1.125rem] custom-shadow rounded-[.625rem] bg-white hover:scale-105 transition duration-[0.3s]'>
                    <Link className='block p-[.9375rem]' to={`/detail/${d.id}`}>
                        <p className='text-center'>{d.name}</p>
                    </Link>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default Cards
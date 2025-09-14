import { useParams } from 'react-router-dom'
import useGetData from '../hooks/useGetData'

const Detail = () => {
  const { id } = useParams()
  const {data, error, loading} = useGetData()
  
  if(loading){
    return <div className='flex justify-center'>
                <span className="loading loading-spinner loading-xl"></span>
           </div>
  }

  if(error){
    return <h1>{error}</h1>
  }

  const item = data && data.find(d => d.id == id)

  if (!item) {
    return <p>Ma'lumot topilmadi</p>
  }
  
  return (
    <div className='min-h-screen flex flex-col items-center justify-center'>
      <h1 className='text-center mb-[1.875rem] text-[1.375rem] font-semibold'>More info:</h1>
      <div className='w-full max-w-[37.5rem] text-[1.1875rem] flex flex-col items-center gap-[1.25rem] custom-shadow bg-white rounded-[.625rem] p-[.625rem]'>
        <p>Name: {item.name}</p>
        <p>Username: {item.username}</p>
        <p>Email: {item.email}</p>
        <p>Website: {item.website}</p>
        <p>Bio: {item.bio}</p>
        <p>City: {item.city}</p>
        <p>Profession: {item.profession}</p>
        <p>Hobbies: {`${item.hobbies[0]}, ${item.hobbies[1]}, ${item.hobbies[2]}`}</p>
      </div>
      
    </div>
  )
}

export default Detail

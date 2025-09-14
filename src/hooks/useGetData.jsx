import React, { useEffect, useState } from 'react'

const url = "https://jsonbek.uz/api/users?style=adventure"

const useGetData = () => {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const getData = async () =>{
    setLoading(true)
    try{
        const res = await fetch(url)
        if(!res.ok){
            throw new Error('Xatolik bor !')
        }
        const data = await res.json()
        setData(data)
    }catch(error){
        setError(error.message)
    }finally{
        setLoading(false)
    }
  }

  useEffect(()=>{
    getData()
  }, [])

  return {data, error, loading}
}

export default useGetData
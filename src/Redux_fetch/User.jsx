import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchData } from './Userslice'

const User = () => {
  const data = useSelector((state) => state.users) // 👈 safety
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchData())
  }, [dispatch])

  return (
    <div>

      <h1>Data list</h1>
      
      {data.length > 0 ? (
            data.map((data,i) => (
                <p key={i}>{data.name} - {data.email}</p>
            ))
        ) : <p>Loading....</p>
        }

      
    </div>
  )
}

export default User

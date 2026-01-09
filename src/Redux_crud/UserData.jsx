import React,{useState} from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {add,remove,update} from './User'

const UserData = () => {
    const {users} = useSelector((state) => state.user)
    const dispatch = useDispatch()
    const [id,Setid] = useState("")
    const [name,setName] = useState("")


  return (
    <div>
         <table border="1" cellPadding="5">
            <thead>
                <tr>
                    <th>s.no</th>
                    <th>name</th>
                    <th>update</th>
                    <th>delete</th>
                </tr>
            </thead>

            <tbody>
                {users.map((i,index) => (
                    <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{i.name}</td>
                        <td>
                            <button 
                             onClick={() => dispatch(update({id :i.id,name : "Updated"}))}
                            >
                              Edit
                            </button>
                        </td>
                        <td>
                            <button  onClick={() => dispatch(remove(i.id))} >
                              delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>


        <input
        type='text'
        placeholder='Enter your id'
        onChange={(e) => Setid(e.target.value)}
        ></input>

        
        <input
        type='text'
        placeholder='Enter your name'
        onChange={(e) => setName(e.target.value)}
        ></input>


        <button onClick={() => {
            dispatch(add({id : id,name : name}))
        }} >Add</button>


    </div>
  )
}

export default UserData
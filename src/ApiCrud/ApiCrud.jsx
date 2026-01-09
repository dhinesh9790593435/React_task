import React,{useState,useEffect} from 'react'
import axios from 'axios'

const ApiCrud = () => {
  const [user,setUSer] = useState([])
  const [formData,setFormData] = useState({
    name : '',
    email :'',
    phone :''
  })
  const [edit,setEdit] = useState(false)
  const [editId,setEditId] = useState(null)


  useEffect( () => {
    const fetchData = async () => {
      const res = await axios.get('http://localhost:4000/data')
      setUSer(res.data)
      
    }

    fetchData()
  })


  function handleChange(e){
    setFormData({
      ...formData,[e.target.name] : e.target.value
    })
  }

  async function handleSubmit(e){
    e.preventDefault()

    if(edit){
       await axios.put(`http://localhost:4000/update/${editId}`,formData)
        alert('Data update successfully')
        setEdit(false)
    }else{
      try{
        const  res = await axios.post('http://localhost:4000/user',formData)
      alert('Data insert successfully',res.data)
      }catch(e){
        console.log(e)
      }
    }
  }


 async function handleDelete(id){
  await axios.delete(`http://localhost:4000/delete/${id}`)
  alert('Data delete successfully')
  }

  async function handleUpdate(data) {
    setEdit(true)
    setFormData(data)
    setEditId(data._id)
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
        type='text'
        name='name'
        placeholder='Enter your name'
        value={formData.name}
        onChange={handleChange}
        />

        <input
        type='text'
        name='email'
        placeholder='Enter your email'
        value={formData.email}
        onChange={handleChange}
        />

        <input
        type='text'
        name='phone'
        placeholder='Enter your phone'
        value={formData.phone}
        onChange={handleChange}
        />

        <button>
          {edit ? 'Update' : 'Add'}
        </button>

      </form>


      <table>
        <thead>
          <tr>
            <th>S.no</th>
            <th>name</th>
            <th>email</th>
            <th>phone</th>
          </tr>
        </thead>

        <tbody>
          {user.map((data,index) => (
            <tr key={index}>
              <td>{index + 1}</td>
               <td>{data.name}</td>
               <td>{data.email}</td>
               <td>{data.phone}</td>
               <td><button onClick={() => handleDelete(data._id)}>Delete</button></td>
               <td><button onClick={() => handleUpdate(data)}>Update</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ApiCrud 
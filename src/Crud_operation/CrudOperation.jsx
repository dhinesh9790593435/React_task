import React,{useState} from 'react'


const CrudOperation = () => {
    const [user,setUser] = useState([])
    const [formData,setUserData] = useState({
        id : '',
        name : '',
        email : ''
    })
    const [edit,setEdit] = useState(false)

    function handleChange(e){
        setUserData({
            ...formData,[e.target.name] : e.target.value
        })
    }

    function handleSubmit(e){
        e.preventDefault()

        if(edit){
            const userUpdate = user.map((data) =>
            data.id === formData.id ? formData : user
            )

            setUser(userUpdate)
        }else{
            const newUser = {...formData,id : Date.now()}
            setUser([...user,newUser])
        }
    }


    function handleDelete(id) {
        const deleteUser = user.filter((data) => data.id !== id)
        setUser(deleteUser)
     }


     function handleUpdate(data){
        setEdit(true)
        setUserData(data)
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
            ></input>

             <input
            type='text'
            name='email'
            placeholder='Enter your email'
            value={formData.email}
            onChange={handleChange}
            ></input>

            <button>
                {edit ? 'Update' : 'Add'}
            </button>

        </form>


        <div>
            <ul>
                {user.map((data,i) => 
                <li key={i}>
                {data.name} - {data.email}
                <button onClick={() => handleDelete(data.id) }>Delete</button>
                <button onClick={() => handleUpdate(data)}>Update</button>
                </li>
                )}
            </ul>
        </div>


    </div>
  )
}

export default CrudOperation
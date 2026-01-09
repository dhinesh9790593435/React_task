import React,{useState} from 'react'
import axios from 'axios'

const Authendication = () => {

  const [form,setForm] = useState({
    username : "",
    password : ""
  })

  const [profile,setProfile] = useState(null)
  const [token,setToken] = useState(localStorage.getItem('token') || "")

  function handleChange(e){
    setForm({
      ...form,[e.target.name] : e.target.value
    })
  }


 async function Register(e){
    e.preventDefault()

    try{
      const res =await axios.post('http://localhost:4000/register',form)
      if(res.data.token){
        localStorage.setItem('token',res.data.token)
        setToken(res.data.token)
        alert("Register successfully")
        console.log(res.data.token)
      }
    }catch(e){
      console.log(e)
    }
  }

  
 async function Login(e){
    e.preventDefault()

    try{
      const res =await axios.post('http://localhost:4000/login',form)
      if(res.data.token){
        localStorage.setItem('token',res.data.token)
        setToken(res.data.token)
        alert("Login successfully")
        console.log(res.data.token)
      }
    }catch(e){
      console.log(e)
    }
  }

  async function  Profile(e) {
    e.preventDefault()

     try{
      const res = await axios.get('http://localhost:4000/profileData',{
        headers : {Authorization : `Bearer ${token}`}
      })
      setProfile(res.data.user)
    }catch(e){
      console.log(e)
    }
  }



  return (
    <div>
      <form>
        <input
        type='text'
        name='username'
        placeholder='Enter your name'
        value={form.username}
        onChange={handleChange}
        />

        <input
        type='text'
        name='password'
        placeholder='Enter your password'
        value={form.password}
        onChange={handleChange}
        />

        <button type='button' onClick={Register}>Register</button>
        <button type='submit' onClick={Login}>Login</button>
        <button type='submit' onClick={Profile}>Profile</button>
       
      </form>

      {token && <p>{token}</p>}
      {profile && (
        <div>
             <h3>Profile Data</h3>
             <pre>{JSON.stringify(profile,null,2)}</pre>
        </div>
      )}
    </div>
  )
}

export default Authendication
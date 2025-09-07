import React, {useState} from 'react'

const Form = () => {
const[formData, setFormData]=useState({
  name: '',
  email: '',
  password:''

})
const handleInput=(e)=>{
  const {name,value}=e.target;
  setFormData({...formData, [name]:value})
}


//   const [name,setName]=useState("");
//   const [email, setEmail]=useState("");
//   const[password, setPassword]=useState("");

//   const handleName=(e)=>{
//     setName(e.target.value);
//   }

//   const handleMail=(e)=>{
//     setEmail(e.target.value);
//   }
   
//   const handlePassword=(e)=>{
//     setPassword( e.target.value);
//   }

const handleSubmit=(e)=>{
  e.preventDefault();
}

  return (

    
   <form onSubmit ={handleSubmit}>
      <label>
        Enter the text:
        <br/>
        <input type='text' value= {formData.name} name= 'name' onChange={handleInput}/>
      </label>
<br/>
      <label>
        Email:
        <br/>
        <input type= 'text' value= {formData.email}  name= 'email' onChange={handleInput}/>
      </label>
      <br/>

      <label>
        Password:
        <br/>
        <input type= 'password' value= {formData.password} name= 'password' onChange={handleInput}/>
      </label>

      <button type ="submit">Submit</button>
      
    </form>
    
  )
}

export default Form

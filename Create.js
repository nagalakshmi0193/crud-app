import React,{useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

export default function Create() {

  const [student, setStudent] = useState({
    name: "",
    age: "",
    email:"",
    password:"",
    course:"",
  })

  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target
    setStudent({...student,[name]: value})}

  const handleSubmit = async(e) => {
    e.preventDefault();
  
    const a=await axios.post("http://127.0.0.1:8000/apis/students/",student)
    console.log(a.data)
    navigate('/view'); 
  }
   
  
  return (
    <>
      <div style={{ width: "400px"}}>
        <h2>Student Form</h2>
      <form onSubmit={handleSubmit}>
        
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={student.name}
          onChange={handleChange} ></input>

        <br /><br />

        <label>Age:</label>
        <input type="number"
          name="age"
          value={student.age}
          onChange={handleChange}></input>

        <br /><br />

        <label>Email:</label>
        <input type="text"
          name="email"
          value={student.email}
          onChange={handleChange}></input>

        <br /><br />

        <label>Password:</label>
        <input type="password"
          name="password"
          value={student.password}
          onChange={handleChange}></input>

        <br /><br />

        <label>Course:</label>
        <input type="text"
          name="course"
          value={student.course}
          onChange={handleChange}></input>

        <br /><br />

        <button type="submit">Submit</button>
      </form>
      </div>
    </>
  )
}

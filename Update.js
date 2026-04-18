import React, {useState, useEffect} from 'react'
import axios from 'axios'
import {useParams, useNavigate} from 'react-router-dom'

export default function Update() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [student, setStudent] = useState({
        name: "",
        age: "",
        email:"",
        password:"",
        course:"",
    })

    useEffect(() => {
    axios.get(`http://127.0.0.1:8000/apis/students/${id}/`)
      .then(res => setStudent(res.data));
    }, [id]);

    const handleChange = (e) => {
    const { name, value } = e.target
    setStudent({...student,[name]: value})}


    const handleUpdate = async (e) => {
    e.preventDefault();
    await axios.put(`http://127.0.0.1:8000/apis/students/${id}/`, student);
    navigate("/view");
   }

  return (
    <div style={{textAlign:"center" ,margin:"90px"}}>
      <div>
        <h2>Student Form</h2>
      <form onSubmit={handleUpdate}>
        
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
        <input type="number"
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

        <button>update</button>
      </form>
      </div>

    </div>
  )
}

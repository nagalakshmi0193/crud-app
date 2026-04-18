import React, {useState, useEffect} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

export default function View() {

    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    const loadData = () => {
    axios.get("http://127.0.0.1:8000/apis/students/")
      .then(res => setUsers(res.data));
    }

    useEffect(() => {
       loadData();
    }, []);
    
    const deleteUser = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/apis/students/${id}/`);
    loadData();
    };

  return (
    <div>
      <div style={{display: "grid",gridTemplateColumns: "repeat(3, 1fr)",gap: "15px"}}>
        {users.map(u => (
        <div style={{ width: "400px",margin: "50px auto",padding: "20px", borderRadius: "10px", boxShadow: "0 4px 10px rgba(0,0,0,0.2)", backgroundColor:"white"}}>
          <h3>{u.name}</h3>
          <p>Age: {u.age}</p>
          <p>Email: {u.email}</p>
          <p>Password: {u.password}</p>
          <p>Course: {u.course}</p>

          <button onClick={()=>deleteUser(u.id)}>Delete</button>
          <button onClick={()=>navigate(`/update/${u.id}`)}>Update</button>
        </div>
        ))}
        </div>
    </div>
  )
}

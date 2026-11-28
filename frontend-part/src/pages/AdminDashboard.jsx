import axios from 'axios';
import React, { useEffect, useState } from 'react'

const AdminDashboard = ({user}) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    try{
        setLoading(true);
        const response = await axios.get('http://localhost:3000/admin/users', {withCredentials: true})
        setUsers(response.data)
        setMessage(response.data.message);
    }
    catch (err) {
        console.log(err);
        setError(err.response?.data?.message || "Something wrong")
    }
    finally{
        setLoading(false)
    }
  }

  useEffect(()=>{
    fetchUsers();
  },[])

  if(loading){
    return <p>Loading....</p>
  }
  return (
    <div>
      <h1>Welcome {user.name}</h1>
      <h2>Admin Dashboard</h2>
      <p>You are logged in as administrator</p>

      <p>Manage Users </p>
      {users.length > 0? (
        <div>
            {users.map((person) => (
            <ul key={person.id}>
                <li>{person.name} - {person.email}</li>
            </ul>
        ))}
        </div>
        ) :(
            <p>No user</p>
        )
        }
      
    </div>
  )
}

export default AdminDashboard
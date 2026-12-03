import React from 'react'
import {useState,useEffect} from 'react'
import axios from 'axios'

const AdminDashboard = ({user}) => {
    const [users,setUsers] = useState([])
    const [loading,setLoading] = useState(true)
    const [message,setMessage] = useState("")
    const [error,setError] = useState("")

    const fetchUsers = async () => {
      try{
        setLoading(true)
        setError("")

        const res = await axios.get('http://localhost:3000/admin/users',{
          withCredentials:true
        })
        setUsers(res.data)
      } catch (error) {
        setError("Failed to fetch users")
      } finally {
        setLoading(false) 
      }
    }

    const handleDelete = async (id) => {
      const confirmDelete = window.confirm("Are you sure you want to delete this user?")
      if(!confirmDelete) return

      try {
        await axios.delete(`http://localhost:3000/admin/users/${id}`, {
          withCredentials:true
        })
        setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id))
      } catch (error) {
        setError("Failed to delete user")
      }
    }

    const handleRoleChange = async (id, newRole) => {
      try {
        await axios.patch(`http://localhost:3000/admin/users/${id}/role`, { role: newRole }, {    
      withCredentials: true
        })
        setUsers((prevUsers) => prevUsers.map((user) => (user.id === id ? { ...user, role: newRole } : user)))
      } catch (error) {
        setError("Failed to update user role")
      } 
    }

    useEffect(()=>{
        fetchUsers()
    }, [])

  if(loading) {
    return <h2>Loading...</h2>
  }

  return (
    <div>
      <h1>Welcome {user.name}</h1>
      <h2>Admin Dashboard</h2>
      <p>You are logged in as administrator</p>

      <h3>Manage Users </h3>

      {/* {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name} - {user.email}</li>
          ))}
        </ul>
      )} */}

      <table border="1" cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
              
              <td>
                <select value={item.role} disabled={item.id === user.id} onChange={(e) => handleRoleChange(item.id, e.target.value)}>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td>
                <button disabled={item.id === user.id} onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )
}

export default AdminDashboard
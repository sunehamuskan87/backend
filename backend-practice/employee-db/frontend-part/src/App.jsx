import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:3001/api'
const App = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: "",
    salary: "",
    department: "",
    city:""
  })
  const [existingId, setExistingId] = useState('');

  const fetchEmployees = async () =>{
        try {
          setLoading(true);
          setError('');
          const response = await axios.get(`${API_URL}/admin/employees`);
          console.log(response.data);
          setEmployees(response.data.employees);
        }
        catch (err) {
          console.log(err);
          setError(err.message);
        }
       finally {
        setLoading(false);
       }
    }

  //runs on first render
  useEffect(() =>{
    fetchEmployees()
  }, [])


  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if(existingId){
      try {
        const response = await axios.put(`${API_URL}/employees/${existingId}`, { name: formData.name, salary: formData.salary, department: formData.department, city: formData.city })
        console.log(response.data);
        alert(response.data.message)
      }
      catch (err) {
        console.log(err);
        alert(err.message);
      }
      finally {
        setFormData({
          name: "",
          salary: "",
          department: "",
          city: ""
        })
        setExistingId(''),
        await fetchEmployees();
      }
      return
    }
    try{
      const response = await axios.post(`${API_URL}/employees`, {name: formData.name, salary: formData.salary, department: formData.department, city: formData.city})
      console.log(response.data);
      setFormData({
        name: "",
        salary: "",
        department: "",
        city: ""
      })
      await fetchEmployees();
    }
    catch (err) {
      console.log(err);
      alert(err.message);
    }
  }

  function handleEdit(employee){
    setExistingId(employee.id);
    setFormData({
      name: employee.name,
      salary: employee.salary,
      department: employee.department,
      city: employee.city
    })
  }

  async function handleDelete(id) {
    try{
      const response = await axios.delete(`${API_URL}/employees/${id}`)
      console.log(response.data)
      alert(response.data.message)
      await fetchEmployees();
    }
    catch (err) {
      console.log(err);
      setError(err.message);
    }
  }

  if(loading){
    return <p>Loading...</p>
  }
  if(error){
    return <p>{error}</p>
  }
  return (
    <div>
      <h1>Employee Management</h1>
      <h2>Total Employees: {employees.length}</h2>
      <form action="" onSubmit={handleSubmit} >
        <input type="text" placeholder='Enter Name' name="name" value={formData.name} onChange={handleChange}  style={{border: '1px solid black', padding: '8px', display:'block', width: '40%', borderRadius: '5px', marginTop: '10px'}}/>
        <input type="number" placeholder='Enter Salary' name="salary" value={formData.salary} onChange={handleChange}  style={{border: '1px solid black', padding: '8px', display:'block', width: '40%', borderRadius: '5px', marginTop: '10px'}} />
        <input type="text" placeholder='Enter Department' name="department" value={formData.department} onChange={handleChange}  style={{border: '1px solid black', padding: '8px', display:'block', width: '40%', borderRadius: '5px', marginTop: '10px'}} />
        <input type="text" placeholder='Enter city name' name="city" value={formData.city} onChange={handleChange}  style={{border: '1px solid black', padding: '8px', display:'block', width: '40%', borderRadius: '5px', marginTop: '10px'}} />
        <button style={{border: '1px solid black', padding: '8px', display:'block', borderRadius: '5px', margin: '10px 0 30px'}} >Add Employee</button>
      </form>

      {employees.length > 0 && (
        <table style={{borderCollapse: 'collapse', width: '70%', margin: '20px auto' }}>
          <thead>
            <tr>
              <th style={{border: '1px solid black', padding: '8px'}}>ID</th>
              <th style={{border: '1px solid black', padding: '8px'}}>Name</th>
              <th style={{border: '1px solid black', padding: '8px'}}>Salary</th>
              <th style={{border: '1px solid black', padding: '8px'}}>Department</th>
              <th style={{border: '1px solid black', padding: '8px'}}>City</th>
              <th style={{border: '1px solid black', padding: '8px'}}>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
              <td style={{border: '1px solid black', padding: '8px'}}>{employee.id}</td>
              <td style={{border: '1px solid black', padding: '8px'}}>{employee.name}</td>
              <td style={{border: '1px solid black', padding: '8px'}}>{employee.salary}</td>
              <td style={{border: '1px solid black', padding: '8px'}}>{employee.department}</td>
              <td style={{border: '1px solid black', padding: '8px'}}>{employee.city}</td>
              <td style={{border: '1px solid black', padding: '8px'}}>
                <button style={{marginLeft: '10px'}} onClick={()=> handleEdit(employee)}>Edit</button>
                <button style={{marginLeft: '10px'}} onClick={()=> handleDelete(employee.id)}>Delete</button>
              </td>
            </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App
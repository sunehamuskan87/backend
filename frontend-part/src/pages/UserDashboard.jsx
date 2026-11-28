import React from 'react'

const UserDashboard = ({user}) => {
    console.log('User data:', user)
  return (
    <div>
        <h1>Welcome User</h1>
        <h2>User Dashboard</h2>

        <p>You are logged in as normal user</p>
    </div>
  )
}

export default UserDashboard
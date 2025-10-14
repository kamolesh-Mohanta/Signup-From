import React, { useEffect, useState } from 'react'

 function ApiCard() {
    const [users,setUsers] = useState([]);
    useEffect(() => {
        const fetchUsers = async () => {
            const res = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await res.json();
            setUsers(data);
           
        }
        fetchUsers();
    },[])
  return (
    <div className='p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5'>
        {users.map((user,index) => (
           <div className='p-5 border-2 m- bg-gray-700 shadow-2xl'>
            <div className=''>
             <h2 className='text-xl my-1'>Name: {user.name}</h2>
             <p className='my-1 text-lg'>Email: {user.email}</p>
            <h2 className='my-1 text-lg'>Username: @{user.username}</h2>
            <p className='text-md'>Phone: {user.phone}</p>
            </div>
            

           </div>
        ))}


    </div>
  )
}
export default ApiCard
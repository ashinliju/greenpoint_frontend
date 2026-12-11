import React, { useEffect, useState } from 'react'
import Adminsidebar from '../components/Adminsidebar'
import AdminHeader from '../components/AdminHeader'
import { HiOutlineSearch } from "react-icons/hi";
import { getAllUserApi } from '../../Services/ApiServices';
import { useNavigate } from 'react-router-dom';

export default function Users() {

  const navigate=useNavigate()

  const [users,setUsers]=useState([])
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    blocked: 0,
  });
  const [search, setSearch] = useState("");

// get users

  const getAllUsers=async()=>{
    const token =sessionStorage.getItem("userToken")
    const reqHeader ={
      Authorization:`Bearer ${token}`
    }
    try{
        const res=await getAllUserApi(reqHeader)
        console.log(res);
        setUsers(res.data.users)  
        setStats(res.data.stats || { total: 0, active: 0, blocked: 0 });


    }
    catch(err){
      console.log(err);
      
    }
  }
  useEffect(()=>{
    getAllUsers()
  },[])

  // used for search the users

const filteredUsers = users.filter((user) => {
  const term = search.toLowerCase();
  const username = String(user.username || "").toLowerCase();
  const email = String(user.email || "").toLowerCase();

  return username.includes(term) || email.includes(term);
});

useEffect(() => {
  localStorage.setItem("usersCount", users.length);
}, [users]);
 
  return (
    <div>
       <div className="flex min-h-screen bg-green-50">
      
            {/* Sidebar */}
            <Adminsidebar />
      
            {/* Main Content */}
            <div className="min-w-0 flex-1">
      
              <AdminHeader />
      
 <div className="min-h-screen rounded-2xl bg-green-50 p-4">

      {/* Heading */}
      <h2 className="text-xl font-bold text-green-900">
        Manage Users
      </h2>

      <p className="mt-3 text-sm text-gray-500">
        View and manage all registered users.
      </p>

      {/* Statistics */}
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">

        <div className="rounded-2xl bg-white p-3">
          <h3 className="text-xl font-semibold text-green-800">{stats.total}</h3>
          <p className="mt-4 text-sm text-gray-500">Total Users</p>
        </div>

        <div className="rounded-2xl bg-white p-3">
          <h3 className="text-xl font-semibold text-green-800">{stats.active}</h3>
          <p className="mt-4 text-sm text-gray-500">Active</p>
        </div>

        <div className="rounded-2xl bg-white p-3">
          <h3 className="text-xl font-semibold text-green-800">{stats.blocked}</h3>
          <p className="mt-4 text-sm text-gray-500">Blocked</p>
        </div>

      </div>

      {/* User List */}
      <div className="mt-3 rounded-2xl bg-white p-4">

        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold text-gray-900">
            User List
          </h3>

          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            All Users
          </span>
        </div>

        {/* Search Design */}
<div className="mb-2 flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-3">
  <HiOutlineSearch className="text-lg text-gray-500" />

  <input
    type="text"
    placeholder="Search users..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full bg-transparent text-sm outline-none"
  />
</div>

        {/* User 1 */}
      {
        filteredUsers.map((item)=>(
                  <div className="flex items-center justify-between border-b border-gray-200 py-5">
          <div>
            <h4 className="text-base font-semibold text-gray-900">
              {item.username}
            </h4>
            <p className="mt-2 text-sm text-gray-500">
              {item.email}
            </p>
          </div>

<span
                  className={
                    users.status === "Blocked"
                      ? "rounded-full bg-red-100 px-4 py-1 text-sm text-red-700"
                      : "rounded-full bg-green-100 px-4 py-1 text-sm text-green-700"
                  }
                >
                  {users.status || "Active"}
                </span>
        </div>
        ))
      }

        {/* User 2 */}


      </div>
    </div>
              </div>

              </div>
    </div>
  )
}

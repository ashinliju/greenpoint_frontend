import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import Adminsidebar from '../components/Adminsidebar'
import { getCollectorsApi } from '../../Services/ApiServices'

export default function CollectorInfo() {

      const [collectors, setCollectors] = useState([]);
        const [search, setSearch] = useState("");
  const [error, setError] = useState("");

    const getcollectors=async()=>{
    const token =sessionStorage.getItem("userToken")
    const reqHeader ={
      Authorization:`Bearer ${token}`
    }
        try{
            const res = await getCollectorsApi(reqHeader)
            console.log(res);
            setCollectors(res.data.collectors)
        }
        catch(err){

        }
    }
    useEffect(()=>{
        getcollectors()
    },[])

      const filteredCollectors = collectors.filter((collector) => {
    const searchText = search.toLowerCase();

    return (
      collector.username?.toLowerCase().includes(searchText) ||
      collector.email?.toLowerCase().includes(searchText) ||
      collector.location?.toLowerCase().includes(searchText)
    );
  });
  return (
    <div>
       <div className="flex min-h-screen bg-green-50">
      
            {/* Sidebar */}
            <Adminsidebar />
      
            {/* Main Content */}
            <div className="min-w-0 flex-1">
      
              <AdminHeader />
      
<main className="min-h-screen bg-green-50 p-4 sm:p-6">
      <h1 className="text-2xl font-bold text-green-900">
        Manage Collectors
      </h1>

      <p className="mt-2 text-gray-600">
        View registered collector details.
      </p>

      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search collectors..."
        className="mt-5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-600"
      />

      {error && <p className="mt-4 text-red-600">{error}</p>}

      {!error && filteredCollectors.length === 0 && (
        <p className="mt-6 rounded-xl bg-white p-5 text-gray-600">
          No collectors found.
        </p>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCollectors.map((collector) => (
          <div
            key={collector._id}
            className="rounded-2xl bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-gray-900">
              {collector.username || "Name not provided"}
            </h2>

            <p className="mt-2 break-all text-sm text-gray-600">
              {collector.email}
            </p>

            <p className="mt-3 text-sm text-gray-600">
              Location: {collector.location || "Not provided"}
            </p>

            <p className="mt-1 text-sm text-gray-600">
              Phone: {collector.phonenumber || "Not provided"}
            </p>

            <span className="mt-4 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
              {collector.status || "Active"}
            </span>
          </div>
        ))}
      </div>
    </main>

              </div>

              </div>
    </div>
  )
}

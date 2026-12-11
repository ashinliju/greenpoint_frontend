import React from "react";
import {
  HiOutlineClipboardList,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineTruck,
} from "react-icons/hi";
import VolunterHeader from '../Components/VolunterHeader'
import { useState } from "react";
import { getAllhistoryApi, getAllpickupApi } from "../../Services/ApiServices";
import { useEffect } from "react";


function VolunteerDashboard() {

  const [pickup,setPickup] =useState([])
  const [history,sethistory]= useState([])

const getActivityReq=async()=>{
    const token =sessionStorage.getItem("userToken")
    const reqHeader ={
      Authorization:`Bearer ${token}`
    }
  try{
    const res = await getAllpickupApi(reqHeader)
    console.log(res);
    setPickup(res.data.activities)
    
  }catch(err){
    console.log(err);
    
  }
}
useEffect(()=>{
  getActivityReq()
},[])



// history
const getcollectedReq=async()=>{
    const token =sessionStorage.getItem("userToken")
    const reqHeader ={
      Authorization:`Bearer ${token}`
    }
  try{
    const res = await getAllhistoryApi(reqHeader)
    console.log(res);
    sethistory(res.data.activities)
    
  }catch(err){
    console.log(err);
    
  }
}
useEffect(()=>{
  getcollectedReq()
},[])

const total=history.length + pickup.length

  return (
    <div>
        <VolunterHeader/>
<div className="mx-auto min-h-screen w-full max-w-7xl rounded-3xl bg-green-50 p-4 sm:p-5">
          <h1 className="text-2xl font-semibold text-green-900">
        Collector Dashboard
      </h1>

      <p className="mt-3 text-sm text-slate-500">
        Welcome back, Collector!
      </p>

      {/* Statistics */}
<div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">

  {/* Total */}
  <div className="rounded-2xl bg-white p-4 shadow-sm">
    <div className="text-xl text-green-600">📦</div>
    <h2 className="mt-2 text-3xl font-semibold text-green-800">
       {total}
    </h2>
    <p className="mt-1 text-sm text-slate-500">Total</p>
  </div>

  {/* Collected */}
  <div className="rounded-2xl bg-white p-4 shadow-sm">
    <div className="text-xl text-green-600">✅</div>
    <h2 className="mt-2 text-3xl font-semibold text-green-800">
      {history.length}
    </h2>
    <p className="mt-1 text-sm text-slate-500">Collected </p>
  </div>

  {/* Pending */}
  <div className="rounded-2xl bg-white p-4 shadow-sm">
    <div className="text-xl text-green-600">⏳</div>
    <h2 className="mt-2 text-3xl font-semibold text-green-800">
       {pickup.length}
    </h2>
    <p className="mt-1 text-sm text-slate-500">Pending</p>
  </div>

</div>

      {/* Recent Requests */}
      <div className="mt-4 rounded-2xl bg-white p-4 sm:p-5">
        <h2 className="mb-1 text-xl font-semibold text-gray-900">
          Recent Requests
        </h2>

        <div>
          {pickup.map((request, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-3 border-b border-slate-200 py-6 last:border-b-0"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {request.activityType}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {request.user.username}
                </p>
              </div>

              <span
                className={`whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium `}
              >
                {request.pickupStatus}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  )
}

export default VolunteerDashboard

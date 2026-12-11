import React from 'react'
import VolunterHeader from '../Components/VolunterHeader'
import { getAllhistoryApi } from '../../Services/ApiServices'
import { useState } from 'react'
import { useEffect } from 'react'


export default function VolunteerCollectionhistory() {
  const [pickup,setPickup] =useState([])
const getActivityReq=async()=>{
    const token =sessionStorage.getItem("userToken")
    const reqHeader ={
      Authorization:`Bearer ${token}`
    }
  try{
    const res = await getAllhistoryApi(reqHeader)
    console.log(res);
    setPickup(res.data.activities)
    
  }catch(err){
    console.log(err);
    
  }
}
useEffect(()=>{
  getActivityReq()
},[])

const totalweight=pickup.reduce((total,item)=>total +Number(item.quantity || 0),0)

  return (
    <div>
      <VolunterHeader/>
       <div className="mx-auto w-full max-w-5xl rounded-2xl bg-green-50 p-4 sm:p-5">
      <h2 className="text-2xl font-semibold text-green-900">
        Collection History
      </h2>

      {/* Summary Cards */}
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-4">
          <h3 className="text-2xl font-semibold text-green-800">{pickup.length}</h3>
          <p className="mt-5 text-sm text-slate-500">Completed Pickups</p>
        </div>

        <div className="rounded-2xl bg-white p-4">
          <h3 className="text-2xl font-semibold text-green-800">{totalweight} kg</h3>
          <p className="mt-5 text-sm text-slate-500">Waste Collected</p>
        </div>
      </div>

      {/* Completed Collections */}
      <div className="mt-3 rounded-2xl bg-white p-4">
        <h3 className="mb-1 text-lg font-semibold text-gray-900">
          Completed Collections
        </h3>

        {pickup.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-3 border-b border-slate-200 py-6 last:border-b-0"
          >
            <div>
              <h4 className="text-base font-semibold text-gray-900">
                {item.activityType}
              </h4>

              <p className="mt-2 text-sm text-slate-500">
                {item.user.username} · {new Date(item.activityDate).toLocaleDateString("en-GB")}
              </p>
            </div>

            <div className="flex flex-col items-end gap-1">
              <span className="rounded-full bg-green-100 px-2 py-1 text-sm font-medium text-green-700">
                Completed
              </span>

              <span className="text-sm text-green-800">
                {item.quantity} kg
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  )
}

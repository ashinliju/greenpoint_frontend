import React, { useEffect } from 'react'
import { HiOutlineSearch, HiOutlineLocationMarker } from "react-icons/hi";
import VolunterHeader from '../Components/VolunterHeader';
import { useState } from 'react';
import { getAllpickupApi, markPickupCollectedApi } from '../../Services/ApiServices';
import { Button } from 'flowbite-react';

function VolunteerCollection() {
const [pickup,setPickup] =useState([])
const [selectPickup,setSelectPickup]=useState([])
const [collection,setCollection]=useState([])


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



// handle update

const handleUpdate=async(item)=>{
    const token =sessionStorage.getItem("userToken")
    const reqHeader ={
    Authorization:`Bearer ${token}`
    }
  try{
    const res = await markPickupCollectedApi(item._id,reqHeader)
          setCollection((current) =>
        current.map((collection) =>
          collection._id === item._id ? res.data.activity : Collected
        )
      );
  }
  catch(err){
    console.log(err);
    
  }
}
  return (
    <div>
        <VolunterHeader/>
       <div className="mx-auto w-full max-w-5xl rounded-2xl bg-green-50 p-4 sm:p-5">
      <h2 className="text-xl font-semibold text-green-900">
        Collection Requests
      </h2>

      <p className="mt-3 text-sm text-slate-500">
        Manage your assigned waste pickup requests.
      </p>

      {/* Search */}
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-white px-3 py-3">
        <HiOutlineSearch className="text-lg text-slate-500" />
        <input
          type="text"
          placeholder="Search requests..."
          className="w-full border-none bg-transparent text-sm text-gray-700 outline-none focus:ring-0"
        />
      </div>

      {/* Request Cards */}


      <div className="mt-3 space-y-3">
        {pickup.map((item, index) => (
          <div
            key={index}
            className="rounded-xl bg-white p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold text-gray-900">
                {item.activityType}
              </h3>

              <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-800">
                {item.pickupStatus}
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-600">
              User: {item.user?.username || item.user?.email || "Unknown"}
            </p>

            <p className="mt-3 flex items-center gap-1 text-xs text-slate-500">
              <HiOutlineLocationMarker className="text-sm text-green-600" />
              {item.location}
            </p>

            <p className="mt-3 text-xs text-slate-500">
             Pickup date: {new Date(item.activityDate).toLocaleDateString('en-GB')}
            </p>

<div className='flex justify-center gap-8'>
              <Button
             onClick={() => setSelectPickup(item)}
             className="mt-2 w-full rounded-lg bg-green-100 py-2 text-md font-semibold text-green-800 transition hover:bg-green-200">
              View Details
            </Button>

{
  item.pickupStatus == "Pending" &&(
                <Button
            onClick={()=>handleUpdate(item)}
             className="mt-2 w-full rounded-lg bg-green-100 py-2 text-md font-semibold text-green-800 transition hover:bg-green-200">
             Collected
            </Button>
  )
}
</div>
          </div>
        ))}
      </div>
    </div>

     {/* modal for view Request */}

{selectPickup && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          Pickup Request
        </h2>

        <button
          type="button"
          onClick={() => setSelectPickup(null)}
          className="rounded-lg px-3 py-1 text-gray-500 hover:bg-gray-100"
        >
          ✕
        </button>
      </div>

      <div className="space-y-4">
        <p><strong>Type:</strong> {selectPickup.activityType}</p>
        <p><strong>Title:</strong> {selectPickup.title}</p>
        <p><strong>Unit:</strong> {selectPickup.unit}</p>
        <p><strong>Quantity:</strong> {selectPickup.quantity}</p>
        <p><strong>Description:</strong> {selectPickup.description}</p>
      </div>

      <button
        type="button"
        onClick={() => setSelectPickup(null)}
        className="mt-6 w-full rounded-lg bg-green-700 py-2 font-semibold text-white hover:bg-green-800"
      >
        Close
      </button>

    </div>
  </div>
)}

    </div>
  
  )
}

export default VolunteerCollection

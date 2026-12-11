import React, { useEffect, useState } from 'react'
import { HiOutlineUser } from "react-icons/hi";
import { getvolunterProfileApi, volunterupdateprofileApi } from '../../Services/ApiServices';

export default function VolunteerProfile() {
const [isModalOpen, setIsModalOpen] = useState(false);

    const [profile,setprofile]=useState({
    username: "",
    email: "",
    location: "",
    phonenumber:'',
    })
  
    const getProfile=async()=>{
         const token =sessionStorage.getItem("userToken")
      const reqHeader ={
        Authorization:`Bearer ${token}`
      }
      try{
        const res=await getvolunterProfileApi(reqHeader)
        console.log(res);
        setprofile(res.data.user)
      }
      catch(err){
        console.log(err);
        
      }
    }
    useEffect(()=>{
      getProfile()
    },[])


    // update

      const handleChange = (e) => {
      setprofile((current) => ({
        ...current,
        [e.target.name]: e.target.value,
      }));
    };
    
      const updateprofile=async(e)=>{
          e.preventDefault();
        const token =sessionStorage.getItem("userToken")
        const reqHeader ={
          Authorization:`Bearer ${token}`
        }
        const reqBody={
            username: profile.username,
            email:profile.email,
            location: profile.location,
            phonenumber: profile.phonenumber
        }
        try{
          const res=await volunterupdateprofileApi(reqHeader,reqBody)
          console.log(res);
          setprofile(res.data.user)
          setIsModalOpen(false);
          
        }catch(err){
          console.log(err);
          
        }
      }

  return (
    <div>
       <div className="mx-auto w-full max-w-5xl rounded-2xl bg-green-50 p-4 sm:p-5">
      <h2 className="text-xl font-semibold text-green-900">
        My Profile
      </h2>

      {/* Profile Card */}
      <div className="mt-3 flex flex-col items-center rounded-2xl bg-white p-4">
        <div className="flex h-18 w-18 items-center justify-center rounded-full bg-green-100 p-4">
          <HiOutlineUser className="text-4xl text-green-800" />
        </div>

        <h3 className="mt-3 text-base font-semibold text-gray-900">
          Collector Name
        </h3>

        <p className="mt-2 text-xs text-slate-500">
          Waste Collection Staff
        </p>

        <span className="mt-2 rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
          Active Collector
        </span>
      </div>

      {/* Personal Information */}
      <div className="mt-3 rounded-2xl bg-white p-3">
        <h3 className="mb-4 text-base font-semibold text-gray-900">
          Personal Information
        </h3>

<div className="space-y-4">
  {/* Full Name */}
  <div>
    <label className="mb-1.5 block text-sm font-medium text-slate-600">
      Full Name
    </label>
    <input
      type="text"
      value={profile?.username || ""}
      readOnly
      placeholder="No name available"
      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none cursor-not-allowed"
    />
  </div>

  {/* Email */}
  <div>
    <label className="mb-1.5 block text-sm font-medium text-slate-600">
      Email Address
    </label>
    <input
      type="email"
      value={profile?.email || ""}
      readOnly
      placeholder="No email available"
      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none cursor-not-allowed"
    />
  </div>

  {/* Phone */}
  <div>
    <label className="mb-1.5 block text-sm font-medium text-slate-600">
      Phone Number
    </label>
    <input
      type="tel"
      value={profile?.phonenumber || ""}
      readOnly
      placeholder="No phone number available"
      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none cursor-not-allowed"
    />
  </div>

  {/* Location */}
  <div>
    <label className="mb-1.5 block text-sm font-medium text-slate-600">
      Location
    </label>
    <input
      type="text"
      value={profile?.location || ""}
      readOnly
      placeholder="No location available"
      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none cursor-not-allowed"
    />
  </div>
</div>

        <button
         onClick={() => setIsModalOpen(true)}
        className="mt-3 w-full rounded-lg bg-green-800 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900">
          Edit Profile
        </button>
      </div>
    </div>





      {/* modal */}
{
  isModalOpen &&(  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

  <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">

    {/* Header */}
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          Edit Profile
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Update your personal information
        </p>
      </div>

      <button
      onClick={()=>setIsModalOpen(false)}
      className="rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700">
        ✕
      </button>
    </div>

    {/* Form */}
    <form onSubmit={updateprofile} className="space-y-5">

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
          Full Name
        </label>
        <input
        value={profile.username}
          type="text"
          placeholder="Enter your full name"
          className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
          Email Address
        </label>
        <input
          value={profile.email}
          type="email"
          placeholder="Enter your email address"
          className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
          Location
        </label>
  <input
    name="location"
    onChange={handleChange}
    value={profile.location || ""}
    type="text"
    placeholder="Enter your location"
  className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"

  />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
          Phone Number
        </label>
<input
  name="phonenumber"
  onChange={handleChange}
  value={profile.phonenumber || ""}
  type="tel"
  placeholder="Enter your phone number"
  className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
/>
      </div>

      {/* Footer Buttons */}
      <div className="flex justify-end gap-3 border-t border-gray-200 pt-5 dark:border-gray-700">
        <button
          type="button"
          className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
        >
          Save Changes
        </button>
      </div>

    </form>
  </div>
</div>
)
}
    </div>
  )
}

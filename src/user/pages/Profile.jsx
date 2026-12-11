import { Button } from 'flowbite-react'
import React from 'react'
import Header from '../components/Header'
import { CiCamera } from "react-icons/ci";
import { FaPencilAlt } from "react-icons/fa";
import { useState } from 'react';
import { getmyactivitiesApi, getProfileApi, updateprofileApi } from '../../Services/ApiServices';
import { useEffect } from 'react';


export default function Profile() {
// const userData=JSON.parse(sessionStorage.getItem("user"))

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
      const res=await getProfileApi(reqHeader)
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
      const res=await updateprofileApi(reqHeader,reqBody)
      console.log(res);
      setprofile(res.data.user)
      setIsModalOpen(false);
      
    }catch(err){
      console.log(err);
      
    }
  }

  const [getActivities,setGetActivities] = useState([])
  
  const getMyActivities=async()=>{
        const token =sessionStorage.getItem("userToken")
      const reqHeader ={
        Authorization:`Bearer ${token}`
      }
    try{
      const res = await getmyactivitiesApi(reqHeader)
      console.log(res);
      setGetActivities(res.data.activities)
      
    }
    catch(err){
      console.log(err);
      
    }
  }
  useEffect(()=>{
    getMyActivities()
  },[])

  const points = getActivities
  .filter((item) => item.pointsAwarded)
  .reduce((total, item) => total + Number(item.pointsAwarded || 0), 0);

  return (
    <div>
      <Header/>
<section className="min-h-screen bg-green-50 px-1 py-10 dark:bg-gray-900">

  <div className="mx-auto max-w-6xl">

    {/* Header */}
    <div className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-extrabold text-green-800 dark:text-green-400">
          My Profile
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage your personal information
        </p>
      </div>

  <div>
      {/* Edit Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="rounded-lg bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700"
      >
        Edit Profile
      </button>

  
    </div>

    </div>

    {/* Profile Card */}
    <div className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">

      {/* Green Header Background */}
      <div className="h-32 bg-gradient-to-r from-green-700 via-emerald-600 to-teal-500"></div>

      {/* Profile Details */}
      <div className="px-6 pb-8">

        <div className="-mt-12 flex flex-col items-center gap-5 sm:flex-row sm:items-end">

          {/* Profile Image */}
          <div className="relative">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-green-100 text-3xl font-extrabold text-green-700 shadow-md">
            {profile.username?.trim().split(" ").map((item) => item[0]).slice(0, 2).join("").toUpperCase()}
            </div>

            <button
              aria-label="Change profile photo"
              className="absolute bottom-1 right-1 rounded-full bg-green-600 p-2 text-white shadow-md transition hover:bg-green-700"
            >
              <CiCamera size={16} />
            </button>
          </div>

          {/* User Details */}
          <div className="flex-1 pb-2 text-center sm:text-left">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              {}
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">

            </p>

            <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-700 dark:bg-green-900 dark:text-green-300">
              🌱 Eco Warrior
            </span>
          </div>

        </div>

<div className="flex flex-col items-center justify-center rounded-2xl border border-green-100 bg-gradient-to-br from-green-50 to-emerald-100 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg">

  <h1 className="text-2xl font-bold text-green-700">
    Points
  </h1>

  <p className="mt-2 text-4xl font-extrabold text-green-900">
    {points}
  </p>

  <span className="mt-2 text-sm font-medium text-green-600">
    Keep earning rewards!
  </span>

</div>

        {/* Divider */}
        <hr className="my-8 border-gray-200 dark:border-gray-700" />

        {/* Profile Information */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-gray-800 dark:text-white">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            <div className="rounded-xl bg-green-50 p-4 dark:bg-gray-700">
              <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">
                Full Name
              </p>
              <p className="font-semibold text-gray-800 dark:text-white">
                {profile.username}
              </p>
            </div>

            <div className="rounded-xl bg-green-50 p-4 dark:bg-gray-700">
              <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">
                Email Address
              </p>
              <p className="font-semibold text-gray-800 dark:text-white">
                {profile.email}
              </p>
            </div>
            <div className="rounded-xl bg-green-50 p-4 dark:bg-gray-700">
              <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">
                Location
              </p>
              <p className="font-semibold text-gray-800 dark:text-white">
                {profile.location}
              </p>
            </div>
            <div className="rounded-xl bg-green-50 p-4 dark:bg-gray-700">
              <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">
                Phone Number
              </p>
              <p className="font-semibold text-gray-800 dark:text-white">
                {profile.phonenumber}
              </p>
            </div>

          </div>
        </div>

      </div>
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
          value={profile.username || ""}
          onChange={handleChange}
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
</section>
    </div>
  )
}

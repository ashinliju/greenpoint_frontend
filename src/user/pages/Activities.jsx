import React, { useEffect } from 'react'
import Header from '../components/Header'
import { FaCamera } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { Button } from 'flowbite-react';
import { useState } from 'react';
import { addActivityApi, deleteActivityApi, getmyactivitiesApi, makePaymentApi } from '../../Services/ApiServices';
import {loadStripe} from '@stripe/stripe-js'

const wastePickupFees = {
  "paper-waste": 50,
  "e-waste": 100,
  "plastic-waste": 50,
};

export default function Activities() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // add activity

  const [activityDetails, setActivityDetails] = useState({
  activityType: "",
  title: "",
  description: "",
  quantity: "",
  unit: "",
  activityDate: "",
  location: "",
  proofImage: [],
});
const [previewList, setPreviewList] = useState([]);

const activityType = activityDetails.activityType;
const pickupFee = wastePickupFees[activityType];
const needsPickupPayment = pickupFee !== undefined;

const handleaddActivity = async (e) => {
  e.preventDefault();

  const reqBody = new FormData();
  // const wasteTypes = ["paper-waste", "e-waste", "plastic-waste"];
  // const needsPickup = wasteTypes.includes(activityDetails.activityType);

for (const [key, value] of Object.entries(activityDetails)) {
    if (key === "proofImage") {
      value.forEach((image) => reqBody.append("proofImage", image));
    } else if (key !== "pickupFee") {
      reqBody.append(key, value);
    }
  }

  if (needsPickupPayment) {                         
    reqBody.set("pickupFee", String(pickupFee));
  }

    const token =sessionStorage.getItem("userToken")
    const reqHeader ={
      Authorization:`Bearer ${token}`
    }

  try {
    const res = await addActivityApi(reqHeader,reqBody);
    console.log(res);
    setIsModalOpen(false)
    await getMyActivities();
  } catch (err) {
    console.error(err);
  }
};

const handleUploadImages = (e) => {
  const selectedFiles = Array.from(e.target.files || []);

  if (selectedFiles.length === 0) return;

  const remainingSlots = 3 - activityDetails.proofImage.length;
  const filesToAdd = selectedFiles.slice(0, remainingSlots);

  const updatedImages = [...activityDetails.proofImage, ...filesToAdd];

  setActivityDetails((prev) => ({
    ...prev,
    proofImage: updatedImages,
  }));

  const newPreviews = filesToAdd.map((file) => URL.createObjectURL(file));

  setPreviewList((prev) => [...prev, ...newPreviews]);

  // Allows choosing the same file again after removing it.
  e.target.value = "";
};






// get its activity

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

const [showAll, setShowAll] = useState(false);

const displayedActivities = showAll
  ? getActivities
  : getActivities.slice(0, 3);

  const approvedCount = getActivities.filter(
  (item) => item.status?.toLowerCase() === "approved"
).length;

const pendingCount = getActivities.filter(
  (item) => item.status?.toLowerCase() === "pending"
).length;

const totalKg = getActivities
  .filter((item) => item.unit?.toLowerCase() === "kg")
  .reduce((total, item) => total + Number(item.quantity || 0), 0);

const points = getActivities
  .filter((item) => item.pointsAwarded)
  .reduce((total, item) => total + Number(item.pointsAwarded || 0), 0);

  const approvedPercentage =
  getActivities.length > 0
    ? Math.round((approvedCount /getActivities.length ) * 100)
    : 0;



    // payment
    const getPickupFee = (type) => {
  const normalizedType = String(type || "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");

  const fees = {
    paperwaste: 50,
    ewaste: 100,
    plasticwaste: 50,
  };

  return fees[normalizedType] || 0;
};

    const handlePayment = async(activityId)=>{

      const stripe = await loadStripe('pk_test_51UaqzrPCMww2vRlWo8ioJ1h1x6XDdik6szsAQhf3deY7aImcp1M5Vw7kXitNBPeeD5MMDmcE279lnRBnf2BunDNZ00F6cFm0uU')
      console.log(stripe);
      
     const token =sessionStorage.getItem("userToken")
    const reqHeader ={
      Authorization:`Bearer ${token}`
    }
      try{
        const res =await makePaymentApi(activityId,reqHeader)
                console.log(res.data.url);

     const checkoutUrl = res.data.url; // if backend responds with { url: session.url }

if (!checkoutUrl) {
  throw new Error("Checkout URL was not returned by the server");
}

window.location.assign(checkoutUrl);
        
      }
      catch(err){
        console.log(err);
        
      }
    }



    // delete activity

  const handleDeleteActivity = async (activity) => {
  const confirmed = window.confirm("Delete this activity?");
  if (!confirmed) return;

      const token =sessionStorage.getItem("userToken")
    const reqHeader ={
    Authorization:`Bearer ${token}`
    }

  try {
    await deleteActivityApi(activity._id, reqHeader);

    setGetActivities((current) =>
      current.filter((item) => item._id !== activity._id)
    );
  } catch (err) {
    console.error(err);
  }
};


  return (
    <div>
      <Header/>

<div className="min-h-screen bg-green-50 px-4 py-10 dark:bg-gray-900">

  <div className="mx-auto max-w-6xl">

    {/* Heading */}
    <div className="mb-8">
      <h1 className="text-3xl font-extrabold text-green-700 dark:text-green-400">
        My Activities
      </h1>
      <p className="mt-2 text-base text-gray-600 dark:text-gray-400">
        Make a difference one step at a time
      </p>
    </div>

    {/* Green Points Balance */}
    <div className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-green-700 via-emerald-600 to-green-500 p-8 text-white shadow-lg">

      <div className="relative z-10">
        <h2 className="text-sm font-bold uppercase tracking-widest text-green-100">
          Your Green Point Balance
        </h2>

        <h1 className="my-4 text-5xl font-extrabold">
          {points} GP
        </h1>

        <p className="text-sm font-medium text-green-100">
          🌱 Keep going! You're making an impact.
        </p>
      </div>

      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10"></div>
      <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/10"></div>

    </div>

    {/* Statistics Grid */}
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

      {/* Total Activities */}
      <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-2xl dark:bg-green-900">
          🌿
        </div>

        <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white">
          {getActivities.length}
        </h2>

        <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">
          Total Activities
        </p>
      </div>

      {/* Approved */}
      <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl dark:bg-emerald-900">
          ✅
        </div>

        <h2 className="text-3xl font-extrabold text-emerald-600">
          {approvedCount}
        </h2>

        <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">
          Approved
        </p>
      </div>

      {/* Pending */}
      <div className="rounded-2xl border border-yellow-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-2xl dark:bg-yellow-900">
          ⏳
        </div>

        <h2 className="text-3xl font-extrabold text-yellow-600">
          {pendingCount}
        </h2>

        <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">
          Pending
        </p>
      </div>

      {/* CO2 Saved */}
      <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl dark:bg-blue-900">
          🌍
        </div>

        <h2 className="text-3xl font-extrabold text-blue-600">
          {totalKg}
        </h2>

        <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">
          Total in Kg
        </p>
      </div>

    </div>

  </div>

{/* expolre activities */}
 <section className="bg-green-50 px-6 py-12 dark:bg-gray-900">

  <div className="mx-auto max-w-6xl">

    {/* Heading */}
    <h1 className="mb-8 text-3xl font-extrabold text-green-800 dark:text-green-400">
      Explore Activities
    </h1>

    {/* Activities Grid */}
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {/* Plastic Recycling */}
      <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-3xl dark:bg-green-900">
          ♻️
        </div>

        <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
          Plastic Recycling
        </h2>

        <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
          Recycle plastic waste
        </p>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700 dark:bg-green-900 dark:text-green-300">
            + 50 GP
          </span>



        </div>

      </div>

      {/* paper Recycling */}
      <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-3xl dark:bg-green-900">
          📄
        </div>

        <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
          Paper Recycling
        </h2>

        <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
          Recycle Paper waste
        </p>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700 dark:bg-green-900 dark:text-green-300">
            + 30 GP
          </span>

          

        </div>

      </div>

      {/* E-Waste Recycling */}
      <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">

        {/* E-Waste Recycling */}
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-3xl dark:bg-green-900">
          💻
        </div>

        <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
          E-Waste Recycling
        </h2>

        <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
          Recycle old Electronics
        </p>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700 dark:bg-green-900 dark:text-green-300">
            + 80 GP
          </span>

     

        </div>

      </div>

      {/* Public Transport */}
      <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">

          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-3xl dark:bg-green-900">
            🚌
          </div>


        <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
          Public Transport
        </h2>

        <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
          Choose greener Transport
        </p>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700 dark:bg-green-900 dark:text-green-300">
            + 20 GP
          </span>


        </div>

      </div>

      {/* Tree Planting */}
      <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-3xl dark:bg-green-900">
          🌳
        </div>

        <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
          Tree Planting
        </h2>

        <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
          Plant a new Trees
        </p>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700 dark:bg-green-900 dark:text-green-300">
            + 10 GP
          </span>



        </div>

      </div>

      {/* Water saving */}
      <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-3xl dark:bg-green-900">
          💧
        </div>

        <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
          Water saving 
                 </h2>

        <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
          Save water daily
          </p>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700 dark:bg-green-900 dark:text-green-300">
            + 0 GP
          </span>



        </div>

      </div>

    </div>
  </div>
</section>


 <section className="bg-green-50 p-6">

      <div className="mx-auto max-w-6xl space-y-4">

        {/* Monthly Activity Goal */}
        <div className="rounded-2xl bg-white px-6 py-5 shadow-sm">

          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              Monthly Activity Goal
            </h2>

            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
              On Track
            </span>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <span className="text-3xl font-extrabold text-green-800">
              {getActivities.length}
            </span>

            <span className="text-sm text-gray-500">
              / 15 activities completed
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-green-500"
              style={{ width: `${approvedPercentage}%` }}
            ></div>
          </div>

          <p className="mt-4 text-sm text-gray-500">
            Only {15-getActivities.length} more activities to reach your goal!
          </p>

        </div>

        {/* Recent Activities */}

<div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">

  {/* Header */}
  <div className="flex items-center justify-between mb-6">
    <div>
      <h2 className="text-xl font-bold text-gray-900">
        Recent Activities
      </h2>
      <p className="text-sm text-gray-500 mt-1">
        Track your recent waste collection activities
      </p>
    </div>

    <span className="text-sm font-semibold bg-green-50 text-green-700 px-3 py-1 rounded-full">
      {getActivities.length} Activities
    </span>
  </div>

  {/* Activities */}
  <div className="space-y-3">

    {displayedActivities.map((item, index) => (
      <div
        key={item._id || index}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-gray-100 hover:border-green-200 hover:bg-green-50/40 transition"
      >

        {/* Activity Details */}
        <div className="flex items-center gap-4">

          <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center">
            <span className="text-xl">♻️</span>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 capitalize">
              {item.activityType}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {new Date(item.activityDate).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric"
              })}
            </p>
            {item.paymentStatus === "Paid" && (
        <p className="mt-3 text-sm font-semibold text-green-700">
          Pickup payment completed
        </p>
      )}
          </div>


          {item.status === "Pending" &&
  !["Inprogress", "Collected"].includes(item.pickupStatus) && (
    <button
      type="button"
      onClick={() => handleDeleteActivity(item)}
      className="rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-200"
    >
      Delete
    </button>
  )}

        </div>

        {/* Status */}
        <div className="flex items-center gap-3 flex-wrap">

          <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
            item.pickupStatus === "Collected"
              ? "bg-blue-50 text-blue-700"
              : "bg-yellow-50 text-yellow-700"
          }`}>
            PickupStatus : {item.pickupStatus}
          </span>

          <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
            item.status === "Approved"
              ? "bg-green-100 text-green-700"
              : item.status === "Rejected"
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700"
          }`}>
            Status : {item.status}
          </span>

        </div>

      </div>
    ))}

    {/* Empty State */}
    {getActivities.length === 0 && (
      <p className="text-center text-gray-500 py-8">
        No activities found.
      </p>
    )}

  </div>

  {/* See All Button */}
  {getActivities.length > 5 && (
    <div className="mt-5 text-center">
      <button
        onClick={() => setShowAll(!showAll)}
        className="text-sm font-semibold text-green-700 hover:text-green-900 transition"
      >
        {showAll ? "Show Less ↑" : "See All Activities →"}
      </button>
    </div>
  )}

</div>


      </div>

    </section>


    <section className="bg-green-50 p-4">

      <div className="mx-auto max-w-6xl rounded-2xl bg-green-100 p-4 sm:p-5">

        {/* Heading */}
        <div className="mb-3 flex items-center gap-3">
          <FaCamera 
 className="h-6 w-6 text-green-800" />

          <h1 className="text-xl font-bold text-gray-900">
            Submit a New Activity
          </h1>
        </div>

        {/* Description */}
        <p className="mb-3 text-sm text-gray-600 sm:text-base">
          Completed an eco-friendly activity? Submit its details and proof
          photo for verification.
        </p>

        {/* Submit Button */}
        <Button
        onClick={() => setIsModalOpen(true)}
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-green-700 px-6 py-5 text-lg font-bold text-white transition duration-300 hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300"
        >
          <FaPlus size={20} />
          Submit Activity
        </Button>

      </div>

 {getActivities.map((item) => {
  const fee = getPickupFee(item.activityType);

  return (
    <div key={item._id}>
      {fee > 0 && item.paymentStatus !== "Paid" && (
        <button
          type="button"
          onClick={() => handlePayment(item._id)}
          className="mt-3 w-full rounded-xl bg-green-700 py-3 font-bold text-white transition hover:bg-green-800"
        >
          Pay ₹{fee} for pickup
        </button>
      )}


    </div>
  );
})}
    </section>

<section className='mx-auto max-w-6xl rounded-2xl bg-green-100 p-4 sm:p-5'>
  <div className='bg-green-600 text-white rounded-2xl p-4 sm:p-5'>
    <h1 className='font-bold text-3xl'>EVERY ACTIONS COUNTS!🌍</h1>
    <h1>Your small green habits can create a big change for our planet.</h1>
  </div>
</section>




{/* modal */}


{isModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-activity-title"
      className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
    >
      {/* Modal Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
        <h2
          id="submit-activity-title"
          className="text-2xl font-bold tracking-tight text-green-900"
        >
          Submit Activity
        </h2>

        <button
          type="button"
          onClick={() => setIsModalOpen(false)}
          aria-label="Close modal"
          className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-green-600"
        >
          <FaTimes size={20} />
        </button>
      </div>

      {/* Activity Form */}
      <form
        // onSubmit={handleaddActivity}
          // Add your activity submission logic here.
        className="space-y-5 p-6"
      >
  
      <div>
        <label
          htmlFor="activityType"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          Activity Type
        </label>

        <select
          id="activityType"
          name="activityType"
          value={activityDetails.activityType}
          onChange={(e) => setActivityDetails({...activityDetails,activityType:e.target.value})}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
          required
        >
          <option value="" disabled>
            Select activity type
          </option>
          <option value="paper-waste">Paper-waste</option>
          <option value="e-waste">E-waste</option>
          <option value="plastic-waste">Plastic-waste</option>
          <option value="public-transport">Public Transport</option>
          <option value="plant-a-tree">Plant a tree</option>
        </select>
      </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-700">
            Title
          </label>
          <input
            onChange={(e) => setActivityDetails({...activityDetails,title:e.target.value})}
            type="text"
            name="title"
            placeholder="Enter title"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-700">
            Description
          </label>
          <textarea
          onChange={(e) => setActivityDetails({...activityDetails,description:e.target.value})}
            name="description"
            placeholder="Enter description"
            rows={4}
            className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Quantity
            </label>
            <input
              onChange={(e) => setActivityDetails({...activityDetails,quantity:e.target.value})}
              type="number"
              name="quantity"
              min="1"
              placeholder="Quantity"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Unit
            </label>
            <input
          onChange={(e) => setActivityDetails({...activityDetails,unit:e.target.value})}
              type="text"
              name="unit"
              placeholder="kg, pieces..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-700">
            Activity Date
          </label>
          <input
          onChange={(e) => setActivityDetails({...activityDetails,activityDate:e.target.value})}          
            type="date"
            name="activityDate"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
            required
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-700">
            Location
          </label>
          <input
          onChange={(e) => setActivityDetails({...activityDetails,location:e.target.value})}
            type="text"
            name="location"
            placeholder="Enter location"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-700">
            Proof Images
          </label>
          <input
          onChange={(e)=>handleUploadImages(e)}
            type="file"
            name="proofImage"
            accept="image/*"
            multiple
            className="w-full cursor-pointer rounded-xl border border-slate-300 bg-white text-sm text-slate-600 file:mr-4 file:cursor-pointer file:border-0 file:bg-green-50 file:px-4 file:py-3 file:font-semibold file:text-green-800 hover:file:bg-green-100"
          />
        </div>

        {/* Submit Button */}
        <button
        onClick={handleaddActivity}
          type="submit"
          className="w-full rounded-xl bg-green-700 py-3.5 font-bold text-white shadow-sm transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700/20"
        >
          Submit Activity
        </button>
      </form>
    </div>
  </div>
)}



  

</div>
    </div>
  )
}

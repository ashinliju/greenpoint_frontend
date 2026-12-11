import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Card } from "flowbite-react";
import {
  FaSeedling,
  FaRecycle,
  FaTree,
  FaTrophy,
  FaBus,
  FaCrown,
  FaAward,
   FaLock 
} from "react-icons/fa";
import { getmyactivitiesApi } from '../../Services/ApiServices';


function Achivements() {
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

//  1 badge
  const approvedActivityCount = getActivities.filter(
  (activity) => activity.status === "Approved"
).length;

const isUnlocked = approvedActivityCount >= 10;
  

// 2 badge

const achieverUnlocked = points >= 500;


// 3rd badge

const approvedTreesPlanted = getActivities
  .filter(
    (activity) =>
      activity.status === "Approved" &&
      activity.activityType
        ?.toLowerCase()
        .replace(/[^a-z]/g, "") === "treeplanting"
  )
  .reduce((total, activity) => total + Number(activity.quantity || 0), 0);

const natureSaverUnlocked = approvedTreesPlanted >= 5;

// 4th badge

const ecoChampUnlocked = points >= 5000

// 5th badge

const approvedTransportCount = getActivities.filter(
  (activity) =>
    activity.status === "Approved" &&
    activity.activityType?.toLowerCase().replace(/[^a-z]/g, "") ===
      "publictransport"
).length;

const greenTravellerUnlocked = approvedTransportCount >= 20;

// 6th badge

const planetLegendUnlocked = points >=10000



// statistics
const badgeStates = [
  isUnlocked,              // Green Starter
  achieverUnlocked,        // Point-based badge
  natureSaverUnlocked,     // Nature Saver
  ecoChampUnlocked,        // Eco Champion
  greenTravellerUnlocked,  // Green Traveller
  planetLegendUnlocked,    // Planet Legend
];

const totalBadges = badgeStates.length;
const unlockedBadges = badgeStates.filter(Boolean).length;
const lockedBadges = totalBadges - unlockedBadges;

  return (
    <div>
          <Header/>

            <div className="min-h-screen bg-green-50 p-3">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <h2 className="text-3xl font-bold text-green-800">
          My Achievements 🏆
        </h2>
        <p className="text-md text-gray-500">
          Complete green activities and unlock badges!
        </p>

        {/* Statistics */}
<div className="mt-2 grid grid-cols-3 gap-2">
  <div className="rounded-lg bg-white p-2 text-center shadow-sm">
    <h1 className="text-2xl font-semibold text-green-800">{totalBadges}</h1>
    <p className="text-lg text-gray-500">Total</p>
  </div>

  <div className="rounded-lg bg-white p-2 text-center shadow-sm">
    <h1 className="text-2xl font-semibold text-green-800">{lockedBadges}</h1>
    <p className="text-lg text-gray-500">Locked</p>
  </div>

  <div className="rounded-lg bg-white p-2 text-center shadow-sm">
    <h1 className="text-2xl font-semibold text-green-800">{unlockedBadges}</h1>
    <p className="text-lg text-gray-500">Unlocked</p>
  </div>
</div>

        {/* Overall Progress */}
        <div className="mt-2 rounded-xl bg-white p-2">
          <h3 className="text-2xl font-semibold text-gray-800">
            Overall Progress
          </h3>

          <div className="mt-1 flex justify-between text-md text-gray-500">
            <span>{unlockedBadges} out of {totalBadges} achievements</span>
            <span className="font-semibold text-gray-800">
              {totalBadges > 0
  ? Math.round((unlockedBadges / totalBadges) * 100)
  : 0}%
            </span>
          </div>

          <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200">
            <div
              className="h-1.5 rounded-full bg-green-600 transition-all"
              style={{ }}
            />
          </div>
        </div>

        {/* Badges */}
        <h3 className="mb-2 mt-3 text-xs font-semibold text-gray-800">
          My Badges
        </h3>

<div className="grid grid-cols-2 gap-3 sm:grid-cols-2">

  {/* 1. Green Starter */}
  <Card className="w-full rounded-xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
    <div className="mb-3 flex justify-center">
      <div       className={`flex h-14 w-14 items-center justify-center rounded-full ${
        isUnlocked
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-400"
      }`}>
        {isUnlocked?<FaSeedling size={28} />:<FaLock size={24} />}
      </div>
    </div>

<div className="text-center">
  <h5 className="text-base font-bold text-gray-800">
    Green Starter
  </h5>

  <p className="mt-1 text-xs text-gray-500">
    Approved activities: {Math.min(approvedActivityCount, 10)} / 10
  </p>

  <span
    className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
      isUnlocked
        ? "bg-green-100 text-green-700"
        : "bg-gray-100 text-gray-600"
    }`}
  >
    {isUnlocked ? "Unlocked" : "Locked"}
  </span>
</div>

  </Card>

  {/* 2. Recycling Hero */}
 <Card className="w-full rounded-xl border border-green-100 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
  <div className="mb-3 flex justify-center">
    <div
      className={`flex h-14 w-14 items-center justify-center rounded-full ${
        achieverUnlocked
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-400"
      }`}
    >
      {achieverUnlocked ? <FaAward size={28} /> : <FaLock size={24} />}
    </div>
  </div>

  <div className="text-center">
    <h5 className="text-base font-bold text-gray-800">
      GreenPoints Achiever
    </h5>

    <p className="mt-1 text-xs text-gray-500">
      Earn 500 GreenPoints ({Math.min(points, 500)} / 500)
    </p>

    <span
      className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
        achieverUnlocked
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      {achieverUnlocked ? "Unlocked" : "Locked"}
    </span>
  </div>
</Card>

  {/* 3. Nature Saver */}

<Card className="w-full rounded-xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
  <div className="mb-3 flex justify-center">
    <div
      className={`flex h-14 w-14 items-center justify-center rounded-full ${
        natureSaverUnlocked
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-400"
      }`}
    >
     { natureSaverUnlocked?<FaTree size={28} /> : <FaLock size={24} />}
    </div>
  </div>

  <div className="text-center">
    <h5 className="text-base font-bold text-gray-800">
      Nature Saver
    </h5>

    <p className="mt-1 text-xs text-gray-500">
      Plant trees: {Math.min(approvedTreesPlanted, 5)} / 5
    </p>

    <span
      className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
        natureSaverUnlocked
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      {natureSaverUnlocked ? "Unlocked" : "Locked"}
    </span>
  </div>
</Card>

  {/* 4. Eco Champion */}

<Card className="w-full rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
  <div className="mb-3 flex justify-center">
    <div
      className={`flex h-14 w-14 items-center justify-center rounded-full ${
        ecoChampUnlocked
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-400"
      }`}
    >
      {ecoChampUnlocked ? <FaTrophy size={28} /> : <FaLock size={24} />}
    </div>
  </div>

  <div className="text-center">
    <h5 className="text-base font-bold text-gray-800">Eco Champion</h5>

    <p className="mt-1 text-xs text-gray-500">
      Earn 5,000 GreenPoints ({Math.min(Number(points || 0), 5000)} / 5,000)
    </p>

    <span
      className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
        ecoChampUnlocked
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      {ecoChampUnlocked ? "Unlocked" : "Locked"}
    </span>
  </div>
</Card>

  {/* 5. Green Traveller */}

<Card className="w-full rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
  <div className="mb-3 flex justify-center">
    <div
      className={`flex h-14 w-14 items-center justify-center rounded-full ${
        greenTravellerUnlocked
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-400"
      }`}
    >
      {greenTravellerUnlocked ? <FaBus size={28} /> : <FaLock size={24} />}
    </div>
  </div>

  <div className="text-center">
    <h5 className="text-base font-bold text-gray-800">
      Green Traveller
    </h5>

    <p className="mt-1 text-xs text-gray-500">
      Approved trips: {Math.min(approvedTransportCount, 20)} / 20
    </p>

    <span
      className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
        greenTravellerUnlocked
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      {greenTravellerUnlocked ? "Unlocked" : "Locked"}
    </span>
  </div>
</Card>


  {/* 6. Planet Legend */}

<Card className="w-full rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
  <div className="mb-3 flex justify-center">
    <div
      className={`flex h-14 w-14 items-center justify-center rounded-full ${
        planetLegendUnlocked
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-400"
      }`}
    >
      {planetLegendUnlocked ? <FaCrown size={28} /> : <FaLock size={24} />}
    </div>
  </div>

  <div className="text-center">
    <h5 className="text-base font-bold text-gray-800">Planet Legend</h5>

    <p className="mt-1 text-xs text-gray-500">
      Earn 10,000 GreenPoints ({Math.min(points, 10000)} / 10,000)
    </p>

    <span
      className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
        planetLegendUnlocked
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      {planetLegendUnlocked ? "Unlocked" : "Locked"}
    </span>
  </div>
</Card>

</div>

        {/* Motivation */}
<div className="mt-2 rounded-lg bg-green-800 p-3 text-white">
  <h3 className="text-sm font-bold">
    Keep Going! 🌱
  </h3>
  <p className="mt-1 text-xs text-green-100">
    Every green action brings you closer to your next achievement.
  </p>
</div>

      </div>
    </div>

    </div>
  )
}

export default Achivements

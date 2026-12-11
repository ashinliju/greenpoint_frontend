import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { getLeaderBoardApi } from '../../Services/ApiServices';

export default function Leaderboard() {

  const [leaderboard,setleaderboard]=useState([])

  const getleaderBoard = async()=>{
         const token =sessionStorage.getItem("userToken")
    const reqHeader ={
      Authorization:`Bearer ${token}`
    }
    try{
      const res = await getLeaderBoardApi(reqHeader)
      console.log(res);
      setleaderboard(res.data.leaderboard)
    }
    catch(err){
      console.log(err);
      
    }
  }
  useEffect(()=>{
    getleaderBoard()
  },[])
  return (
    <div>
      <Header/>


       <section className="min-h-screen bg-[#effaf3] px-4 py-12">
      {/* Heading */}
      <div className="mb-10 text-center">
        <h1 className="mb-3 flex items-center justify-center gap-3 text-3xl font-extrabold text-emerald-600">
          🏆 Global Leaderboard
        </h1>

<div className="mx-auto mb-6 max-w-xl rounded-2xl border border-yellow-200 bg-gradient-to-r from-yellow-50 to-emerald-50 p-6 text-center shadow-md">
  <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-1 text-sm font-semibold text-yellow-800">
    🏆 Rank #1
  </span>

  <h1 className="mt-3 text-2xl font-extrabold text-emerald-800 sm:text-3xl">
    {leaderboard[0]?.username || "No leader yet"}
  </h1>

  {leaderboard[0] && (
    <p className="mt-1 text-sm font-medium text-gray-600">
      {Number(leaderboard[0].ecoPoints || 0).toLocaleString()} EcoPoints
    </p>
  )}
</div>

        <p className="text-sm font-medium text-emerald-800">
          Top eco-warriors making a difference!
        </p>
      </div>

      {/* Leaderboard Card */}
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-white p-5 shadow-lg sm:p-8">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[650px] text-left text-sm">

            {/* Table Header */}
            <thead className="bg-gradient-to-r from-emerald-500 to-teal-400 text-white">
              <tr>
                <th className="px-4 py-4 font-bold">Rank</th>
                <th className="px-4 py-4 font-bold">Username</th>
                <th className="px-4 py-4 text-center font-bold">EcoPoints</th>
                <th className="px-4 py-4 text-center font-bold">Activities</th>
                <th className="px-4 py-4 text-center font-bold">CO₂ Saved (kg)</th>
              </tr>
            </thead>

            {/* Table Body */}
<tbody className="divide-y divide-emerald-100">
  {leaderboard.map((user) => (
    <tr
      key={user._id}
      className="transition-colors hover:bg-emerald-50"
    >
      <td className="px-4 py-4">
        <span
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
            user.rank === 1
              ? "bg-yellow-100 text-yellow-700"
              : user.rank === 2
              ? "bg-gray-100 text-gray-700"
              : user.rank === 3
              ? "bg-orange-100 text-orange-700"
              : "bg-emerald-50 text-emerald-700"
          }`}
        >
          {user.rank}
        </span>
      </td>

      <td className="px-4 py-4 font-semibold text-gray-800">
        {user?.username || user?.email}
      </td>

      <td className="px-4 py-4 text-center font-bold text-emerald-700">
        {Number(user.ecoPoints || 0).toLocaleString()}
      </td>

      <td className="px-4 py-4 text-center text-gray-600">
        {user.activities}
      </td>

      <td className="px-4 py-4 text-center font-medium text-teal-700">
        {Number(user.co2SavedKg || 0).toFixed(2)}
      </td>
    </tr>
  ))}
</tbody>

          </table>
        </div>

        {/* Bottom Message */}
        <div className="mt-6 rounded-xl bg-emerald-50 p-4 text-center">
          <p className="text-sm font-medium text-emerald-800">
            🌱 Every green action counts. Keep making a difference!
          </p>
        </div>

      </div>
    </section>
    </div>
  )
}

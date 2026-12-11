import React from 'react'
import Adminsidebar from '../components/Adminsidebar'
import AdminHeader from '../components/AdminHeader'

export default function Challenges() {


  const challenges = [
    {
      title: "Plastic-Free Week",
      description: "Avoid single-use plastic for 7 days",
      points: "200 GP",
      status: "Active",
    },
    {
      title: "Plant 5 Trees",
      description: "Plant and care for five saplings",
      points: "300 GP",
      status: "Active",
    },
    {
      title: "Green Transport",
      description: "Use public transport for 5 days",
      points: "150 GP",
      status: "Completed",
    },
  ];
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
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-green-900">
          Manage Challenges
        </h2>

        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          Admin
        </span>
      </div>

      {/* Create Challenge Section */}
      <div className="mt-3 rounded-2xl bg-green-800 p-4 text-white">

        <p className="text-xs font-medium text-green-100">
          CHALLENGE MANAGEMENT
        </p>

        <h3 className="mt-2 text-lg font-bold">
          Create Green Challenges
        </h3>

        <p className="mt-1 text-sm text-green-100">
          Encourage users to complete eco-friendly goals.
        </p>

        <button className="mt-1 w-full rounded-lg bg-white py-3 text-sm font-semibold text-green-800 transition hover:bg-green-100">
          + Add New Challenge
        </button>

      </div>

      {/* Existing Challenges */}
      <h3 className="mb-3 mt-4 text-base font-semibold text-gray-900">
        Existing Challenges
      </h3>

      <div className="space-y-3">

        {challenges.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl bg-white p-4 transition duration-300 hover:shadow-md"
          >

            {/* Title and Status */}
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-base font-semibold text-gray-900">
                {item.title}
              </h4>

              <span
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                  item.status === "Active"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {item.status}
              </span>
            </div>

            {/* Description */}
            <p className="mt-3 text-sm text-gray-500">
              {item.description}
            </p>

            {/* Points and Actions */}
            <div className="mt-2 flex items-center justify-between">
              <p className="text-sm font-semibold text-green-700">
                {item.points}
              </p>

              <div className="flex gap-1 text-sm text-gray-500">
                <button className="transition hover:text-green-700">
                  Edit
                </button>

                <span>·</span>

                <button className="transition hover:text-red-600">
                  Delete
                </button>
              </div>
            </div>

          </div>
        ))}

      </div>

    </div>

              </div>

              </div>
    </div>
  )
}

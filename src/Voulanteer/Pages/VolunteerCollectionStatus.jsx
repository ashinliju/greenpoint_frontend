import React from 'react'
import VolunterHeader from '../Components/VolunterHeader';

export default function VolunteerCollectionStatus() {
    const collections = [
    {
      waste: "Plastic Waste",
      customer: "Anu Joseph",
      status: "In Progress",
      button: "Update Status",
      statusColor: "bg-blue-100 text-blue-600",
    },
    {
      waste: "Paper Waste",
      customer: "Rahul Kumar",
      status: "In Progress",
      button: "Update Status",
      statusColor: "bg-blue-100 text-blue-600",
    },
    {
      waste: "E-Waste",
      customer: "Meera S",
      status: "Completed",
      button: "View Details",
      statusColor: "bg-green-100 text-green-700",
    },
  ];
  return (
    <div>
        <VolunterHeader/>
       <div className="mx-auto w-full max-w-5xl rounded-2xl bg-green-50 p-4 sm:p-5">
      <h2 className="text-2xl font-semibold text-green-900">
        My Collections
      </h2>

      <p className="mt-3 text-sm text-slate-500">
        Track and update your assigned collections.
      </p>

      <div className="mt-3 space-y-3">
        {collections.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl bg-white p-4"
          >
            <h3 className="text-lg font-semibold text-gray-900">
              {item.waste}
            </h3>

            <p className="mt-3 text-sm text-slate-500">
              Customer: {item.customer}
            </p>

            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-sm text-slate-500">
                Collection Status
              </p>

              <span
                className={`rounded-full px-2 py-1 text-sm font-medium ${item.statusColor}`}
              >
                {item.status}
              </span>
            </div>

            <button className="mt-3 w-full rounded-lg bg-green-100 py-2.5 text-sm font-semibold text-green-800 transition hover:bg-green-200">
              {item.button}
            </button>
          </div>
        ))}
      </div>
    </div>
    </div>
  )
}

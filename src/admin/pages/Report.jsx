import React from 'react'
import Adminsidebar from '../components/Adminsidebar'
import AdminHeader from '../components/AdminHeader'
import { getAdminDashboardStatsApi } from '../../Services/ApiServices'
import { useEffect } from 'react'
import { useState } from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useRef } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

export default function Report() {

  const [getrepot,setGetReport] = useState([])
  const [dashboardStats, setDashboardStats] = useState({
  wasteRecycled: 0,
  co2Saved: 0,
  registeredUsers: 0,
  pointsAwarded: 0,
});

 const report=async()=>{
      const token =sessionStorage.getItem("userToken")
    const reqHeader ={
      Authorization:`Bearer ${token}`
    }
  const res = await getAdminDashboardStatsApi(reqHeader)
  console.log(res);
    setGetReport(res.data.activityStats)
      setDashboardStats(res.data.stats);

 }

 useEffect(()=>{
  report()
 },[])

 const pieData = getrepot.map((item) => ({
  name: item.name || item.label,
  value: Number(item.value ?? item.count ?? 0),
}));


const reportRef = useRef(null);

const downloadReport = async () => {
  if (!reportRef.current) return;

  try {
    const canvas = await html2canvas(reportRef.current, {
      scale: 2,
      backgroundColor: "#f0fdf4",
    });

    if (!canvas.width || !canvas.height) {
      throw new Error("The report area has no size to capture");
    }

    const image = canvas.toDataURL("image/jpeg", 0.95);
    const pdf = new jsPDF("landscape", "mm", "a4");

    const margin = 10;
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const scale = Math.min(
      (pageWidth - margin * 2) / canvas.width,
      (pageHeight - margin * 2) / canvas.height
    );

    const imageWidth = canvas.width * scale;
    const imageHeight = canvas.height * scale;

    pdf.addImage(
      image,
      "JPEG",
      (pageWidth - imageWidth) / 2,
      (pageHeight - imageHeight) / 2,
      imageWidth,
      imageHeight
    );

    pdf.save("greenpoints-report.pdf");
  } catch (err) {
    console.error("Could not download report:", err);
  }
};

const chartColors = ["#15803d", "#2563eb", "#f97316", "#9333ea", "#e11d48"];
 
  return (
  <div className="flex min-h-screen bg-green-50">
      <Adminsidebar />

      <div className="min-w-0 flex-1">
        <AdminHeader />

        <main className="min-h-screen bg-green-50 p-4">
          <button
            type="button"
            onClick={downloadReport}
            className="mb-4 rounded-lg bg-green-700 px-5 py-2 font-semibold text-white hover:bg-green-800"
          >
            Download PDF
          </button>

          {/* Sidebar, header, and download button are outside this capture area */}
          <div ref={reportRef} className="rounded-2xl bg-green-50">
            <h2 className="text-xl font-bold text-green-900">
              Reports &amp; Analytics
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Track GreenPoints platform performance.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-4">
                <h3 className="text-2xl font-semibold text-green-800">
                  {dashboardStats.wasteRecycled.toLocaleString()} kg
                </h3>
                <p className="mt-5 text-sm text-gray-500">Waste Recycled</p>
              </div>

              <div className="rounded-2xl bg-white p-4">
                <h3 className="text-2xl font-semibold text-green-800">
                  {dashboardStats.co2Saved.toLocaleString()} kg
                </h3>
                <p className="mt-5 text-sm text-gray-500">CO₂ Saved</p>
              </div>

              <div className="rounded-2xl bg-white p-4">
                <h3 className="text-2xl font-semibold text-green-800">
                  {dashboardStats.registeredUsers.toLocaleString()}
                </h3>
                <p className="mt-5 text-sm text-gray-500">Registered Users</p>
              </div>

              <div className="rounded-2xl bg-white p-4">
                <h3 className="text-2xl font-semibold text-green-800">
                  {dashboardStats.pointsAwarded.toLocaleString()}
                </h3>
                <p className="mt-5 text-sm text-gray-500">Points Awarded</p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-white p-4">
              <h2 className="mb-4 font-semibold text-gray-900">
                Activity Statistics
              </h2>

              <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-2">
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={110}
                      >
                        {pieData.map((item, index) => (
                          <Cell
                            key={item.name}
                            fill={chartColors[index % chartColors.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) => [`${value} activities`, "Count"]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-3">
                  {pieData.map((item, index) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="h-4 w-4 rounded-sm"
                          style={{
                            backgroundColor:
                              chartColors[index % chartColors.length],
                          }}
                        />
                        <span className="text-sm text-gray-700">
                          {item.name}
                        </span>
                      </div>

                      <span className="font-semibold text-gray-900">
                        {Number(item.value) || 0}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

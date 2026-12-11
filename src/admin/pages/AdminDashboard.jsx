import React, { useEffect, useState } from "react";
import {
  HiOutlineUsers,
  HiOutlineClock,
  HiOutlineStar,
  HiOutlineGift,
} from "react-icons/hi2";
import { Link } from "react-router-dom";

import Adminsidebar from "../components/Adminsidebar";
import AdminHeader from "../components/AdminHeader";
import {
  getAllActivitiesApi,
  reviewStatusApi,
} from "../../Services/ApiServices";

const statusOrder = {
  Pending: 0,
  Approved: 1,
  Rejected: 2,
};

const UPLOADS_URL = "http://localhost:3000/uploads";

export default function AdminDashboard() {
  const [activities, setActivities] = useState([]);
  const [stats, setStats] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
  });
  const [usersCount] = useState(
    Number(localStorage.getItem("usersCount")) || 0
  );

  // These were missing from AdminDashboard
  const [proofImages, setProofImages] = useState([]);
  const [selectedActivity, setSelectedActivity] = useState(null);

  const openProof = (images) => {
    const imageList = Array.isArray(images)
      ? images
      : images
        ? [images]
        : [];

    setProofImages(imageList);
  };

  const getActivities = async () => {
    const token = sessionStorage.getItem("userToken");

    try {
      const res = await getAllActivitiesApi({
        Authorization: `Bearer ${token}`,
      });

      const sortedActivities = [...(res.data.activities || [])].sort(
        (a, b) =>
          (statusOrder[a.status] ?? 3) - (statusOrder[b.status] ?? 3)
      );

      setActivities(sortedActivities.slice(0, 3));
      setStats(
        res.data.stats || { pending: 0, approved: 0, rejected: 0 }
      );
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    getActivities();
  }, []);

  const reviewActivity = async (status) => {
    if (!selectedActivity) return;

    const token = sessionStorage.getItem("userToken");

    try {
      await reviewStatusApi(selectedActivity._id, status, {
        Authorization: `Bearer ${token}`,
      });

      setSelectedActivity(null);
      await getActivities();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const getProofUrl = (image) =>
    image.startsWith("http") ? image : `${UPLOADS_URL}/${image}`;

  return (
    <div className="flex min-h-screen bg-green-50">
      <Adminsidebar />

      <div className="min-w-0 flex-1">
        <AdminHeader />

        <main className="min-h-screen rounded-xl bg-green-50 p-4">
          <h2 className="text-xl font-bold text-green-900">
            Dashboard Overview
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            Welcome back, Admin!
          </p>

          {/* Statistics Cards */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-4 transition hover:shadow-md">
              <HiOutlineUsers className="text-xl text-green-600" />
              <h3 className="mt-2 text-xl font-bold text-green-900">
                {usersCount}
              </h3>
              <p className="mt-1 text-sm text-gray-500">Total Users</p>
            </div>

            <div className="rounded-2xl bg-white p-4 transition hover:shadow-md">
              <HiOutlineClock className="text-xl text-green-600" />
              <h3 className="mt-2 text-xl font-bold text-green-900">
                {stats.pending}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Pending Activities
              </p>
            </div>

            <div className="rounded-2xl bg-white p-4 transition hover:shadow-md">
              <HiOutlineStar className="text-xl text-green-600" />
              <h3 className="mt-2 text-xl font-bold text-green-900">—</h3>
              <p className="mt-1 text-sm text-gray-500">Points Awarded</p>
            </div>

            <div className="rounded-2xl bg-white p-4 transition hover:shadow-md">
              <HiOutlineGift className="text-xl text-green-600" />
              <h3 className="mt-2 text-xl font-bold text-green-900">—</h3>
              <p className="mt-1 text-sm text-gray-500">Available Rewards</p>
            </div>
          </div>

          {/* Recent Activity */}
          <section className="mt-3 rounded-2xl bg-white p-4">
            <h3 className="mb-1 text-base font-semibold text-gray-900">
              Recent Activity Submissions
            </h3>

            {activities.length === 0 ? (
              <p className="py-5 text-center text-gray-500">
                No activities found.
              </p>
            ) : (
              activities.map((item) => (
                <div
                  key={item._id}
                  className="border-b border-gray-200 py-5 last:border-b-0"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="text-base font-semibold text-gray-900">
                      {item.activityType}
                    </h4>

                    <div className="flex flex-wrap justify-end gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.status === "Pending"
                            ? "bg-orange-100 text-orange-700"
                            : item.status === "Approved"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.status}
                      </span>

                      <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600">
                        Pickup: {item.pickupStatus || "Not Required"}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 text-sm text-gray-500">
                    User:{" "}
                    {item.user?.username ||
                      item.user?.name ||
                      item.user?.email ||
                      "Unknown"}
                  </p>

                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openProof(item.proofImage)}
                      disabled={!item.proofImage?.length}
                      className="rounded-lg bg-green-100 py-2 text-sm font-semibold text-green-800 hover:bg-green-200 disabled:opacity-50"
                    >
                      View Proof
                    </button>

                    {item.status === "Pending" ? (
                      <button
                        type="button"
                        onClick={() => setSelectedActivity(item)}
                        className="rounded-lg bg-green-100 py-2 text-sm font-semibold text-green-800 hover:bg-green-200"
                      >
                        Review
                      </button>
                    ) : (
                      <span className="py-2 text-center text-sm text-gray-500">
                        Reviewed
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}

            <div className="mt-4 flex justify-center">
              <Link
                to="/adminactivities"
                className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                View all
              </Link>
            </div>
          </section>
        </main>
      </div>

      {/* Proof images modal */}
      {proofImages.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-5">
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={() => setProofImages([])}
                className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
              >
                Close
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {proofImages.map((image, index) => (
                <img
                  key={`${image}-${index}`}
                  src={getProofUrl(image)}
                  alt={`Activity proof ${index + 1}`}
                  className="max-h-[70vh] w-full rounded-lg object-contain"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Review modal */}
      {selectedActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="rounded-xl bg-white p-6">
            <h2 className="mb-4 font-bold">
              Review{" "}
              {selectedActivity.title || selectedActivity.activityType}
            </h2>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => reviewActivity("Approved")}
                className="rounded-lg bg-green-600 px-4 py-2 text-white"
              >
                Approve
              </button>

              <button
                type="button"
                onClick={() => reviewActivity("Rejected")}
                className="rounded-lg bg-red-600 px-4 py-2 text-white"
              >
                Reject
              </button>

              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                className="rounded-lg border px-4 py-2"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
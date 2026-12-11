import React, { useEffect, useState } from "react";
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

export default function AdminDashboard() {
  const [activities, setActivities] = useState([]);
  const [stats, setStats] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  const [selectedActivity, setSelectedActivity] = useState(null);
  const [proofImages, setProofImages] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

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
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    try {
      const res = await getAllActivitiesApi(reqHeader);

      const sortedActivities = [...(res.data.activities || [])].sort(
        (a, b) =>
          (statusOrder[a.status] ?? 3) - (statusOrder[b.status] ?? 3)
      );

      setActivities(sortedActivities);
      setStats(
        res.data.stats || {
          pending: 0,
          approved: 0,
          rejected: 0,
        }
      );
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    getActivities();
  }, []);

  const totalPages = Math.ceil(activities.length / itemsPerPage);

  const paginatedActivities = activities.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const reviewStatus = async (id, status) => {
    const token = sessionStorage.getItem("userToken");
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    try {
      await reviewStatusApi(id, status, reqHeader);
      setSelectedActivity(null);
      await getActivities();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const getProofUrl = (image) =>
    image.startsWith("http")
      ? image
      : `http://localhost:3000/uploads/${image}`;

  return (
    <div className="flex min-h-screen bg-green-50">
      <Adminsidebar />

      <div className="min-w-0 flex-1">
        <AdminHeader />

        <main className="min-h-screen rounded-xl bg-green-50 p-4">
          <h2 className="text-xl font-bold text-green-900">
            Activities &amp; Verification
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            Review submitted eco-friendly activities.
          </p>

          {/* Statistics */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-3">
              <h3 className="text-xl font-semibold text-green-800">
                {stats.pending}
              </h3>
              <p className="mt-5 text-sm text-gray-500">Pending</p>
            </div>

            <div className="rounded-2xl bg-white p-3">
              <h3 className="text-xl font-semibold text-green-800">
                {stats.approved}
              </h3>
              <p className="mt-5 text-sm text-gray-500">Approved</p>
            </div>

            <div className="rounded-2xl bg-white p-3">
              <h3 className="text-xl font-semibold text-green-800">
                {stats.rejected}
              </h3>
              <p className="mt-5 text-sm text-gray-500">Rejected</p>
            </div>
          </div>

          {/* Submitted Activities */}
          <div className="mt-3 rounded-2xl bg-white p-4">
            <h3 className="mb-2 text-base font-semibold text-gray-900">
              Submitted Activities
            </h3>

            {paginatedActivities.length === 0 ? (
              <p className="py-5 text-center text-gray-500">
                No activities found.
              </p>
            ) : (
              paginatedActivities.map((item) => (
                <div
                  key={item._id}
                  className="border-b border-gray-200 py-5 last:border-b-0"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="text-base font-semibold text-gray-900">
                      {item.activityType}
                    </h4>

                    <div className="flex flex-wrap items-center justify-end gap-2">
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

                      <span
                        className={`rounded-full px-3 py-1 text-sm ${
                          item.pickupStatus === "Collected"
                            ? "bg-green-100 text-green-700"
                            : item.pickupStatus === "Pending"
                              ? "bg-orange-100 text-orange-700"
                              : "bg-gray-100 text-gray-600"
                        }`}
                      >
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
                      className="rounded-lg bg-green-100 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-200 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      View Proof
                    </button>

                    {item.status === "Pending" ? (
                      <button
                        type="button"
                        onClick={() => setSelectedActivity(item)}
                        className="rounded-lg bg-green-100 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-200"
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
          </div>

          {/* Pagination */}
          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setCurrentPage((page) => Math.max(page - 1, 1))
              }
              disabled={currentPage === 1}
              className="rounded-lg bg-green-100 px-4 py-2 disabled:opacity-50"
            >
              Previous
            </button>

            <span>
              Page {currentPage} of {Math.max(totalPages, 1)}
            </span>

            <button
              type="button"
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(page + 1, Math.max(totalPages, 1))
                )
              }
              disabled={currentPage >= totalPages}
              className="rounded-lg bg-green-100 px-4 py-2 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </main>
      </div>

      {/* Proof image modal */}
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
                onClick={() =>
                  reviewStatus(selectedActivity._id, "Approved")
                }
                className="rounded-lg bg-green-600 px-4 py-2 text-white"
              >
                Approve
              </button>

              <button
                type="button"
                onClick={() =>
                  reviewStatus(selectedActivity._id, "Rejected")
                }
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
import React from "react";
import { useNavigate } from "react-router-dom";

export default function PaymentSuccess() {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 h-dvh w-full overflow-hidden">
      <img
        src="https://i.pinimg.com/originals/0d/e4/1a/0de41a3c5953fba1755ebd416ec109dd.gif"
        alt="Payment successful"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 flex items-end justify-center bg-black/20 pb-12">
        <button
          type="button"
          onClick={() => navigate("/", { replace: true })}
          className="rounded-xl bg-green-700 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-green-800"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
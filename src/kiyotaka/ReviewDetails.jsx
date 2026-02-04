import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ReviewDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  const review = reviews.find((r) => r.id === id);

  if (!review) {
    return (
      <section className="py-20">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white">Review Not Found</h2>
          <button onClick={() => navigate("/reviews")} className="mt-6 px-6 py-2 rounded bg-blue-500 text-white">
            Back to Reviews
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20">
      <div className="max-w-3xl mx-auto">
        <div className="wireframe p-8 rounded-xl">
          <h2 className="text-3xl font-bold text-white">{review.name}</h2>
          <p className="text-gray-400 mt-4">{review.comment}</p>
          <button onClick={() => navigate("/reviews")} className="text-blue-400 hover:underline">
            Back
          </button>
        </div>
      </div>
    </section>
  );
}

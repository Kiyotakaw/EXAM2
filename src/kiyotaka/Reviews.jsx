import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    setReviews(JSON.parse(localStorage.getItem("reviews")) || []);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newReview = { id: Date.now().toString(), name, comment };
    const updated = [...reviews, newReview];
    localStorage.setItem("reviews", JSON.stringify(updated));
    setReviews(updated);
    setName("");
    setComment("");
  };

  const handleDelete = (id) => {
    const updated = reviews.filter((r) => r.id !== id);
    localStorage.setItem("reviews", JSON.stringify(updated));
    setReviews(updated);
  };

  return (
    <section className="fadeInUp py-20">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <h2 className="text-3xl font-bold text-white">Leave a Review!</h2>
        <p className="text-gray-400">Leave a review or your thoughts below — I’d love to hear from you!</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full p-3 wireframe rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <textarea
            className="w-full p-3 wireframe rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          />
          <button className="bg-blue-500 hover:bg-blue-600 transition px-6 py-2 rounded text-white font-semibold">
            Submit
          </button>
        </form>

        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="wireframe p-4 rounded flex justify-between items-center">
              <div className="text-left">
                <Link to={`/reviews/${review.id}`} className="text-blue-400 hover:underline font-semibold">
                  {review.name}
                </Link>
                <p className="text-gray-300 mt-2">{review.comment}</p>
              </div>
              <button onClick={() => handleDelete(review.id)} className="text-red-400 hover:text-red-600 transition font-bold">
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useState } from "react";

export default function GiveReviews({ onSubmit }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("5");
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !review.trim()) {
      setError("Please enter your name and review before submitting.");
      return;
    }

    setError("");
    if (onSubmit) {
      onSubmit({
        name: name.trim(),
        rating: Number(rating),
        review: review.trim(),
      });
    }
    setSubmitted(true);
  }

  return (
    <section className="give-reviews" aria-labelledby="give-reviews-heading">
      <h2 id="give-reviews-heading">Give Your Review</h2>

      {submitted ? (
        <p role="status" aria-live="polite">
          Thank you! Your review has been submitted.
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reviewer-name">Name</label>
            <input
              id="reviewer-name"
              name="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
              autoComplete="name"
              required
              disabled={submitted}
            />
          </div>

          <div className="form-group">
            <label htmlFor="review-rating">Rating</label>
            <select
              id="review-rating"
              name="rating"
              value={rating}
              onChange={(event) => setRating(event.target.value)}
              disabled={submitted}
            >
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Very good</option>
              <option value="3">3 - Good</option>
              <option value="2">2 - Fair</option>
              <option value="1">1 - Poor</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="review-message">Review</label>
            <textarea
              id="review-message"
              name="review"
              value={review}
              onChange={(event) => setReview(event.target.value)}
              placeholder="Write your feedback"
              rows="4"
              required
              disabled={submitted}
            />
          </div>

          {error && <p role="alert">{error}</p>}

          <button type="submit" disabled={submitted}>
            Submit Review
          </button>
        </form>
      )}
    </section>
  );
}

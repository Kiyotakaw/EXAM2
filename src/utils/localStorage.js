export const getReviews = () => {
  return JSON.parse(localStorage.getItem("reviews")) || [];
};

export const saveReview = (review) => {
  const reviews = getReviews();
  localStorage.setItem("reviews", JSON.stringify([...reviews, review]));
};

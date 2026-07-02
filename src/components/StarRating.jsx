export default function StarRating({ rating, count }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={`star ${s <= rating ? 'filled' : 'empty'}`}>★</span>
      ))}
      {count !== undefined && (
        <span className="review-count">{count}</span>
      )}
    </div>
  );
}

function RatingStars({ rating = 0, onRate, readonly = false }) {
  return (
    <div className="d-flex gap-1 align-items-center flex-wrap">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          type="button"
          className={`btn btn-sm ${value <= rating ? 'btn-warning' : 'btn-outline-secondary'}`}
          onClick={() => !readonly && onRate(value)}
          disabled={readonly}
        >
          ★ {value}
        </button>
      ))}
    </div>
  );
}

export default RatingStars;

import { FaStar } from "react-icons/fa"

const RatingStars = ({ rating, size = 11 }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <FaStar
        key={i}
        size={size}
        className={i < Math.round(rating) ? 'text-[var(--accent)]' : 'text-[var(--border)]'}
      />
    ))}
  </div>
)

export default RatingStars

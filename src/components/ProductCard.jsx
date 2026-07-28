import { useContext, useState } from "react"
import RatingStars from "./RatingStars"
import { motion } from "framer-motion";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { BsCartCheck } from "react-icons/bs";
import { FiShoppingCart } from "react-icons/fi";
import { MyShopStoreContext } from "../context/MyContext";

const ProductCard = ({ variants, product, bg, onNavigate }) => {

  let { uCart, addToCartFun } = useContext(MyShopStoreContext)
  const [isInCart, setIsInCart] = useState(() => {
    return uCart.some((item) => item.id === product.id)
  })

  const [wishlisted, setWishlisted] = useState(false)

  const discounted = product.price * (1 - product.discountPercentage / 100)
  const outOfStock = product.stock === 0

  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="group cursor-pointer"
      onClick={onNavigate}>

      <div className="relative aspect-square rounded-[1.75rem] overflow-hidden" style={{ backgroundColor: bg }}>
        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
          className="w-full h-full object-contain p-8 transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {/* Favorite button */}
        <motion.button
          onClick={(e) => { e.stopPropagation(); setWishlisted((w) => !w) }}
          whileTap={{ scale: 0.8 }}
          className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/85 backdrop-blur flex items-center justify-center shadow-sm"
        >
          {wishlisted ? <FaHeart size={13} className="text-[var(--accent)]" /> : <FaRegHeart size={13} className="text-[var(--ink)]" />}
        </motion.button>

        {product.discountPercentage > 0 && !outOfStock && (
          <span className="absolute top-3 right-3 rounded-full bg-[var(--ink)] text-white text-[11px] font-semibold px-3 py-1.5">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}

        {outOfStock && (
          <span className="absolute top-3 right-3 rounded-full bg-white/90 text-[var(--ink)] text-[11px] font-medium px-3 py-1.5">
            Sold out
          </span>
        )}
      </div>

      <div className="pt-3 px-1">
        <p className="text-[15px] font-medium text-[var(--ink)] truncate">{product.title}</p>

        <div className="relative">
          <div className="flex items-center gap-1.5 mt-1">
            <RatingStars rating={product.rating} />
            <span className="text-[11px] text-[var(--muted)]">({product.rating.toFixed(1)})</span>
          </div>

          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-[15px] font-semibold text-[var(--ink)]">${discounted.toFixed(2)}</span>
            {product.discountPercentage > 0 && (
              <span className="text-[12px] text-[var(--muted)]/70 line-through">${product.price.toFixed(2)}</span>
            )}
          </div>

          {isInCart ? (
            <button
              className="absolute text-sm right-0 bottom-2 flex gap-2 items-center border border-[var(--ink)] rounded-full px-3 py-2 cursor-pointer bg-[var(--ink)] text-white"
            >
              <BsCartCheck size={13} /> Added
            </button>
          ) : (
            <button
              onClick={(event) => {
                event.stopPropagation();
                setIsInCart(true)
                addToCartFun(product)
              }}
              className="absolute text-sm right-0 bottom-2 flex gap-2 items-center border border-[var(--border)] rounded-full px-3 py-2 cursor-pointer bg-[var(--surface)] hover:bg-[var(--ink)] hover:text-white hover:border-[var(--ink)] transition-colors"
            >
              <FiShoppingCart size={14} /> Add
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard

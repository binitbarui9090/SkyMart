import React, { useContext } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag, FiArrowLeft } from 'react-icons/fi'
import { MyShopStoreContext } from '../context/MyContext'

const PALETTE = ['#EDEBFD', '#FFE8DD', '#E1F5E7', '#FFE3EE', '#DCEEFF', '#FFF3D6']

const CartProducts = () => {
  const { uCart, handleClearCart, incrementProductQuantity, decrementProductQuantity, handleRemoveCart } = useContext(MyShopStoreContext)
  const navigate = useNavigate()

  const lineTotal = (p) => {
    const unit = p.price * (1 - (p.discountPercentage || 0) / 100)
    return unit * (p.quantity || 1)
  }

  let subtotal = 0
  for (const p of uCart) {
    subtotal += lineTotal(p)
  }
  const shipping = uCart.length === 0 ? 0 : subtotal > 100 ? 0 : 8
  const total = subtotal + shipping

  // ── empty state ──────────────────────────────
  if (uCart.length === 0) {
    return (
      <div className="bg-[var(--paper)] min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="w-16 h-16 rounded-full bg-[var(--brand-soft)] flex items-center justify-center mb-5">
          <FiShoppingBag size={22} className="text-[var(--brand)]" />
        </div>
        <p className="text-xl font-semibold text-[var(--ink)] mb-1">Your bag is empty</p>
        <p className="text-sm text-[var(--muted)] mb-6">Looks like you haven't added anything yet.</p>
        <button
          onClick={() => navigate('/shop')}
          className="bg-[var(--ink)] hover:bg-[var(--brand-dark)] text-white text-sm font-medium rounded-full px-6 py-3 transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <>
      <div className="bg-[var(--paper)] min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          {/* header */}
          <div className="flex items-center justify-between mb-8 sm:mb-10">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/shop')}
                className="w-9 h-9 rounded-full border border-[var(--border)] flex items-center justify-center hover:bg-[var(--ink)] hover:text-white hover:border-[var(--ink)] transition-colors"
              >
                <FiArrowLeft size={15} />
              </button>

              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)] tracking-tight">Your Bag</h1>
                <p className="text-[13px] text-[var(--muted)]">{uCart.length} item{uCart.length > 1 ? 's' : ''}</p>
              </div>
            </div>

            <button
              onClick={() => {
                handleClearCart();
                toast.info('Cart cleared')
              }}
              className="text-[13px] font-medium text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer border border-[var(--border)] rounded-full px-3 py-2"
            >
              Clear cart
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* item list */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {uCart.map((p, i) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -24, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-4 bg-[var(--surface)] rounded-3xl p-4 border border-[var(--border)]"
                  >
                    <div
                      className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl overflow-hidden flex items-center justify-center"
                      style={{ backgroundColor: PALETTE[i % PALETTE.length] }}
                    >
                      <img src={p.images?.[0] || p.thumbnail} alt={p.title} className="w-full h-full object-contain p-3" />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          {p.brand && (
                            <p className="text-[11px] uppercase tracking-wide text-[var(--muted)] mb-0.5">{p.brand}</p>
                          )}
                          <h2 className="text-[15px] font-medium text-[var(--ink)] truncate">{p.title}</h2>
                        </div>
                        <button
                          onClick={() => handleRemoveCart(p.id)}
                          className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-[var(--muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-dark)] transition-colors"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>

                      <div className="flex items-end justify-between mt-2">
                        <div className="flex items-center border border-[var(--border)] rounded-full overflow-hidden">
                          <button
                            onClick={() => decrementProductQuantity(p.id)}
                            className="w-8 h-8 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--surface-2)]"
                          >
                            <FiMinus size={12} />
                          </button>
                          <span className="w-8 text-center text-[13px] text-[var(--ink)]">{p.quantity}</span>
                          <button
                            onClick={() => incrementProductQuantity(p.id)}
                            className="w-8 h-8 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--surface-2)]"
                          >
                            <FiPlus size={12} />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-[15px] font-semibold text-[var(--ink)]">${lineTotal(p).toFixed(2)}</p>
                          {p.discountPercentage > 0 && (
                            <p className="text-[11px] text-[var(--muted)]/70 line-through">
                              ${(p.price * (p.quantity || 1)).toFixed(2)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* order summary */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="lg:sticky lg:top-24 h-fit bg-[var(--surface)] rounded-3xl border border-[var(--border)] p-6"
            >
              <h3 className="text-[15px] font-semibold text-[var(--ink)] mb-5">Order Summary</h3>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-[13px]">
                  <span className="text-[var(--muted)]">Subtotal</span>
                  <span className="text-[var(--ink)] font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[13px]">
                  <span className="text-[var(--muted)]">Shipping</span>
                  <span className="text-[var(--ink)] font-medium">
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-[11px] text-[var(--muted)]">
                    Add ${(100 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
              </div>

              <div className="flex justify-between items-baseline pt-4 border-t border-[var(--border)] mb-6">
                <span className="text-[14px] font-medium text-[var(--ink)]">Total</span>
                <span className="text-xl font-semibold text-[var(--ink)]">${total.toFixed(2)}</span>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  handleClearCart()
                  toast.success('Product successfully ordered')
                }}
                className="w-full flex items-center justify-center gap-2 bg-[var(--ink)] hover:bg-[var(--brand-dark)] text-white font-medium text-sm rounded-full py-3.5 transition-colors"
              >
                Checkout
              </motion.button>

              <button
                onClick={() => navigate('/shop')}
                className="w-full text-center text-[13px] text-[var(--muted)] hover:text-[var(--ink)] mt-4 transition-colors"
              >
                Continue Shopping
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  )
}

export default CartProducts

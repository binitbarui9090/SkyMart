import React, { useContext, useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useNavigate } from 'react-router'
import { MyShopStoreContext } from '../context/MyContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Footer from '../components/Footer.jsx'
import SearchFilterBar from '../components/SearchFilterBar.jsx'

// each card sits on a flat color block — the signature move of this system
const PALETTE = ['#EDEBFD', '#FFE8DD', '#E1F5E7', '#FFE3EE', '#DCEEFF', '#FFF3D6']

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
}

const gridVariants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } }

const Shop = () => {

  const { products } = useContext(MyShopStoreContext)
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [FeaturedFilter, setFeaturedFilter] = useState('')
  const [clearPopUP, setClearPopUP] = useState(false)
  const [showFilter, setShowFilter] = useState(false)

  const featured = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Top Rated', 'Lowest Rated']

  useEffect(() => {
    if (search || categoryFilter || FeaturedFilter) {
      setClearPopUP(true)
      setShowFilter(true)
    } else {
      setClearPopUP(false)
      setShowFilter(false)
    }
  }, [search, categoryFilter, FeaturedFilter])

  const categories = useMemo(() => {
    if (!products) return []
    return ['All Categories', ...new Set(products.map((p) => p.category))]
  }, [products])

  const filtered = useMemo(() => {
    if (!products) return []

    let list = [...products]

    if (categoryFilter && categoryFilter !== 'All Categories') {
      list = list.filter((p) => p.category === categoryFilter)
    }

    if (search) {
      const q = search.toLowerCase()
      list = list.filter((p) => p.title.toLowerCase().includes(q))
    }

    if (FeaturedFilter === 'Price: Low to High') {
      list.sort((a, b) => a.price - b.price)
    } else if (FeaturedFilter === 'Price: High to Low') {
      list.sort((a, b) => b.price - a.price)
    } else if (FeaturedFilter === 'Top Rated') {
      list.sort((a, b) => b.rating - a.rating)
    } else if (FeaturedFilter === 'Lowest Rated') {
      list.sort((a, b) => a.rating - b.rating)
    }

    return list
  }, [products, categoryFilter, search, FeaturedFilter])

  if (!products || products.length === 0) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4 bg-[var(--paper)]">
        <p className="text-xl font-semibold text-[var(--ink)] mb-1">Nothing here yet</p>
        <p className="text-sm text-[var(--muted)]">Check back soon for new arrivals.</p>
      </div>
    )
  }

  return (
    <>
      <div className="bg-[var(--paper)] min-h-screen">
        <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="inline-block text-[12px] font-medium bg-[var(--brand-soft)] text-[var(--brand-dark)] rounded-full px-3 py-1 mb-3">
                {filtered.length} products
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight leading-tight">
                Our All Products
              </h1>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-xs">
              These products rotate weekly based on availability and demand.
            </p>
          </div>

          <div className="mb-8 sm:mb-10">
            <SearchFilterBar
              search={search}
              setSearch={setSearch}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              categories={categories}
              FeaturedFilter={FeaturedFilter}
              setFeaturedFilter={setFeaturedFilter}
              featured={featured}
              clearPopUP={clearPopUP}
              setClearPopUP={setClearPopUP}
              showFilter={showFilter}
            />
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-24">
              <p className="text-lg font-semibold text-[var(--ink)] mb-1">No products match your filters</p>
              <p className="text-sm text-[var(--muted)]">Try a different search term or category.</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={categoryFilter + search + FeaturedFilter}
                variants={gridVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-7"
              >
                {filtered.map((product, i) => (
                  <ProductCard
                    variants={cardVariants}
                    key={product.id}
                    product={product}
                    bg={PALETTE[i % PALETTE.length]}
                    onNavigate={() => navigate(`/product/${product.id}`)}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Shop

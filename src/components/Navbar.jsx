import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiShoppingBag,
  FiMenu,
  FiX,
  FiUser,
  FiLogOut,
  FiShoppingCart,
  FiMail,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { useContext } from "react";
import { MyShopStoreContext } from "../context/MyContext";

const Navbar = () => {
  const { currentUser, uCart } = useContext(MyShopStoreContext);

  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);
  const [showUserPopUp, setShowUserPopUp] = useState(false);

  const handleLogout = () => {
    setShowUserPopUp(false);

    let confirm = window.confirm("Are you sure you want to logout?");
    if (confirm) {
      localStorage.removeItem("currentUser");
      navigate("/login");
      toast.success("Logged out successfully");
    }
  };

  const navLinkStyle = ({ isActive }) =>
    `relative px-4 py-2 rounded-full text-sm font-medium font-display transition-all duration-300 ${
      isActive
        ? "bg-[var(--ink)] text-white"
        : "text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
    }`;

  const handlSideBarOpenClose = () => {
    setOpenMenu(false);
    setShowUserPopUp(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[var(--paper)]/80 border-b border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* LOGO */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] text-white shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            <FiShoppingBag size={17} />
          </div>
          <span className="text-xl font-display font-bold tracking-tight text-[var(--ink)]">
            Kev<span className="text-[var(--brand)]">Za</span>
          </span>
        </div>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-1 rounded-full bg-[var(--surface)]/60 border border-[var(--border)] p-1">
          <NavLink to="/" className={navLinkStyle}>
            Home
          </NavLink>
          <NavLink to="/shop" className={navLinkStyle}>
            Shop
          </NavLink>
          <NavLink to="/about" className={navLinkStyle}>
            About
          </NavLink>
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden md:flex items-center gap-3 relative">
          {/* Cart */}
          <NavLink
            to="/cart-products"
            className="relative cursor-pointer border border-[var(--border)] rounded-full p-2.5 text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            <FiShoppingCart className="text-lg" />
            {uCart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-semibold text-white">
                {uCart.length}
              </span>
            )}
          </NavLink>

          {/* User */}
          <div
            onClick={() => setShowUserPopUp((prev) => !prev)}
            className="flex items-center gap-2 cursor-pointer border border-[var(--border)] rounded-full p-2.5 px-3 relative text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            <FiUser size={15} />
          </div>

          <AnimatePresence>
            {showUserPopUp && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute top-[52px] right-[92px] flex flex-col gap-2 border bg-[var(--surface)] shadow-xl border-[var(--border)] rounded-2xl p-3.5 min-w-[190px]"
              >
                <span className="text-sm font-semibold text-[var(--ink)] flex gap-2 items-center">
                  <FiUser size={15} className="text-[var(--brand)]" />
                  {currentUser?.fName || "Guest"}
                </span>
                <span className="text-xs text-[var(--muted)] flex items-center gap-2">
                  <FiMail size={13} /> {currentUser?.email}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-sm font-medium border border-[var(--border)] rounded-full py-2.5 px-4 text-[var(--muted)] hover:text-white hover:bg-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            <FiLogOut size={14} />
            Logout
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden flex items-center gap-3">
          <NavLink
            to="/cart-products"
            className="relative cursor-pointer border border-[var(--border)] rounded-full p-2"
          >
            <FiShoppingCart size={18} />
            {uCart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-semibold text-white">
                {uCart.length}
              </span>
            )}
          </NavLink>
          <button
            onClick={() => setOpenMenu((prev) => !prev)}
            className="border border-[var(--border)] rounded-full p-2"
          >
            {openMenu ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-[var(--paper)] border-t border-[var(--border)]"
          >
            <div className="px-6 py-5 space-y-2">
              <NavLink to="/" className={navLinkStyle} onClick={handlSideBarOpenClose}>
                Home
              </NavLink>
              <NavLink to="/shop" className={navLinkStyle} onClick={handlSideBarOpenClose}>
                Shop
              </NavLink>
              <NavLink to="/about" className={navLinkStyle} onClick={handlSideBarOpenClose}>
                About
              </NavLink>

              <div className="flex items-center gap-2 pt-3 mt-2 border-t border-[var(--border)]">
                <FiUser className="text-[var(--brand)]" />
                <span className="text-sm font-medium text-[var(--ink)]">
                  {currentUser?.fName || "Guest"}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-[var(--accent-dark)] pt-2 text-sm font-medium"
              >
                <FiLogOut />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;

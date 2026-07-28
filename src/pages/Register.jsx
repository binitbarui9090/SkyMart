import React, { useContext } from "react";
import { motion } from "framer-motion";
import { FiShoppingBag, FiMail, FiLock, FiUser, FiArrowRight } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router";
import { useForm } from 'react-hook-form';
import { toast } from "react-toastify";
import { MyShopStoreContext } from "../context/MyContext";
import { nanoid } from "nanoid";

const Register = () => {

  const navigate = useNavigate()

  let { allUsers, setAllUser } = useContext(MyShopStoreContext)
  let { register, handleSubmit, formState: { errors }, reset } = useForm({ mode: 'onChange' })

  const handleFormSubmit = (data) => {
    if (allUsers.find((user) => (user.email === data.email))) {
      toast.error('Email already registered')
      return
    }

    if (data.password !== data.cPassword) {
      toast.error('Passwords do not match')
      return
    }

    let newArr = [...allUsers, { ...data, _id: nanoid(), role: 'customer', status: 'active', cart: [], address: [], favorites: [], orders: [] }]
    setAllUser(newArr)
    localStorage.setItem('allUsers', JSON.stringify(newArr))
    reset()
    toast.success('Account created successfully')
    navigate('/login')
  }

  return (
    <div className="fixed inset-0 z-[999] bg-[var(--paper)] flex items-center justify-center px-4 py-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-5xl grid md:grid-cols-2 bg-[var(--surface)] rounded-[2rem] shadow-2xl border border-[var(--border)] overflow-hidden my-auto"
      >
        {/* LEFT SIDE - Branding */}
        <div className="relative hidden md:flex flex-col justify-between p-10 bg-[var(--ink)] overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: "radial-gradient(#FAF7F2 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[var(--accent)]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-[var(--brand)]/25 blur-3xl" />

          <div className="relative flex items-center gap-2.5 text-xl font-display font-bold text-white">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--brand)] to-[var(--accent)]">
              <FiShoppingBag size={16} />
            </div>
            KevZa
          </div>

          <div className="relative">
            <h2 className="font-display text-3xl font-semibold leading-snug text-white">
              Join KevZa and start exploring 🛍️
            </h2>
            <p className="text-white/60 mt-3">
              Create your account and discover quality products curated just for you.
            </p>
          </div>

          <p className="relative text-sm text-white/40">
            © 2026 KevZa. All rights reserved.
          </p>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="p-8 md:p-10">
          <h2 className="font-display text-2xl font-semibold mb-6 text-[var(--ink)]">
            Create Account
          </h2>

          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            {/* Name */}
            <div className="flex items-center border border-[var(--border)] rounded-full px-4 py-2.5 focus-within:border-[var(--brand)] transition-colors">
              <FiUser className="text-[var(--muted)]" />
              <input
                type="text"
                placeholder="Full Name"
                {...register('fName', {
                  required: 'Full name is required!',
                  minLength: { value: 3, message: 'Include minimum 3 characters' },
                  maxLength: { value: 15, message: 'Maximum 15 characters' }
                })}
                className="w-full outline-none px-2 bg-transparent text-[var(--ink)]"
              />
            </div>
            {errors.fName && <p className="text-[var(--accent-dark)] text-sm">{errors.fName.message}</p>}

            {/* Email */}
            <div className="flex items-center border border-[var(--border)] rounded-full px-4 py-2.5 focus-within:border-[var(--brand)] transition-colors">
              <FiMail className="text-[var(--muted)]" />
              <input
                type="email"
                placeholder="Email Address"
                {...register("email", {
                  required: "Email is required!",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
                className="w-full outline-none px-2 bg-transparent text-[var(--ink)]"
              />
            </div>
            {errors.email && <p className="text-[var(--accent-dark)] text-sm">{errors.email.message}</p>}

            {/* Password */}
            <div className="flex items-center border border-[var(--border)] rounded-full px-4 py-2.5 focus-within:border-[var(--brand)] transition-colors">
              <FiLock className="text-[var(--muted)]" />
              <input
                type="password"
                placeholder="Password"
                {...register('password', {
                  required: 'Password is required!',
                  minLength: { value: 6, message: 'Include minimum 6 characters' },
                  maxLength: { value: 10, message: 'Maximum 10 characters' }
                })}
                className="w-full outline-none px-2 bg-transparent text-[var(--ink)]"
              />
            </div>
            {errors.password && <p className="text-[var(--accent-dark)] text-sm">{errors.password.message}</p>}

            {/* Confirm Password */}
            <div className="flex items-center border border-[var(--border)] rounded-full px-4 py-2.5 focus-within:border-[var(--brand)] transition-colors">
              <FiLock className="text-[var(--muted)]" />
              <input
                type="password"
                placeholder="Confirm Password"
                {...register('cPassword', {
                  required: 'Confirm password is required'
                })}
                className="w-full outline-none px-2 bg-transparent text-[var(--ink)]"
              />
            </div>
            {errors.cPassword && <p className="text-[var(--accent-dark)] text-sm">{errors.cPassword.message}</p>}

            {/* Button */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-[var(--ink)] text-white py-3 rounded-full hover:bg-[var(--brand-dark)] transition-colors flex items-center justify-center gap-2 font-medium"
            >
              Register <FiArrowRight size={16} />
            </motion.button>

            {/* Divider */}
            <div className="flex items-center gap-3 text-[var(--muted)] text-sm">
              <div className="flex-1 h-[1px] bg-[var(--border)]"></div>
              OR
              <div className="flex-1 h-[1px] bg-[var(--border)]"></div>
            </div>

            {/* Social Login */}
            <button type="button" className="w-full border border-[var(--border)] py-3 rounded-full hover:bg-[var(--surface-2)] transition-colors flex items-center justify-center gap-3 text-[var(--ink)]">
              <FcGoogle size={20} />
              Continue with Google
            </button>

            {/* Login Redirect */}
            <p className="text-sm text-[var(--muted)] text-center">
              Already have an account?{" "}
              <span
                onClick={() => navigate('/login')}
                className="text-[var(--brand)] hover:text-[var(--brand-dark)] font-medium cursor-pointer"
              >
                Login
              </span>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;

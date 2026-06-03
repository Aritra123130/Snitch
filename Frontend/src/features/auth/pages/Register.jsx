import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {useAuth} from '../hook/useAuth'
import { useNavigate } from 'react-router-dom'
import ContinueWithGoogle from '../Components/ContinuewithGoogle'

const EyeIcon = ({ open }) =>
  open ? (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )

const Register = () => {
  const { handleRegister } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    contactNumber: '',
    email: '',
    password: '',
    isSeller: false,
  })
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log('Register form submitted:', form)
   const res =  await handleRegister({
      email: form.email,
      contactNumber: form.contactNumber,
      password: form.password,
      fullName: form.fullName,
      isSeller: form.isSeller,
    })
    console.log(res);
    navigate('/');
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16"
      style={{ backgroundColor: '#0F0F0F', fontFamily: "'Inter', sans-serif" }}>

      {/* Google Font */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');`}</style>

      <div className="w-full max-w-md rounded-lg px-10 py-12" style={{ backgroundColor: '#1A1A1A' }}>

        {/* Brand Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight mb-1"
            style={{ color: '#F5C518', letterSpacing: '-0.02em' }}>
            Snitch
          </h1>
          <p className="text-sm font-normal" style={{ color: '#9A9078' }}>
            Create your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="fullName" className="text-xs font-medium uppercase tracking-wider"
              style={{ color: '#9A9078' }}>
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-0 py-2.5 text-sm bg-transparent border-0 border-b-2 outline-none transition-colors duration-200 placeholder:opacity-30"
              style={{
                color: '#E5E2E1',
                borderBottomColor: '#4E4633',
              }}
              onFocus={e => (e.target.style.borderBottomColor = '#F5C518')}
              onBlur={e => (e.target.style.borderBottomColor = '#4E4633')}
            />
          </div>

          {/* Contact Number */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contactNumber" className="text-xs font-medium uppercase tracking-wider"
              style={{ color: '#9A9078' }}>
              Contact Number
            </label>
            <div className="flex items-end border-b-2 transition-colors duration-200"
              style={{ borderBottomColor: '#4E4633' }}
              onFocusCapture={e => (e.currentTarget.style.borderBottomColor = '#F5C518')}
              onBlurCapture={e => (e.currentTarget.style.borderBottomColor = '#4E4633')}>
              <span className="pb-2.5 pr-3 text-sm font-medium select-none" style={{ color: '#9A9078' }}>
                +91
              </span>
              <input
                id="contactNumber"
                name="contactNumber"
                type="tel"
                autoComplete="tel"
                required
                value={form.contactNumber}
                onChange={handleChange}
                placeholder="98765 43210"
                className="flex-1 py-2.5 text-sm bg-transparent border-0 outline-none placeholder:opacity-30"
                style={{ color: '#E5E2E1' }}
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-medium uppercase tracking-wider"
              style={{ color: '#9A9078' }}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-0 py-2.5 text-sm bg-transparent border-0 border-b-2 outline-none transition-colors duration-200 placeholder:opacity-30"
              style={{
                color: '#E5E2E1',
                borderBottomColor: '#4E4633',
              }}
              onFocus={e => (e.target.style.borderBottomColor = '#F5C518')}
              onBlur={e => (e.target.style.borderBottomColor = '#4E4633')}
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-xs font-medium uppercase tracking-wider"
              style={{ color: '#9A9078' }}>
              Password
            </label>
            <div className="flex items-end border-b-2 transition-colors duration-200"
              style={{ borderBottomColor: '#4E4633' }}
              onFocusCapture={e => (e.currentTarget.style.borderBottomColor = '#F5C518')}
              onBlurCapture={e => (e.currentTarget.style.borderBottomColor = '#4E4633')}>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="Min. 8 characters"
                className="flex-1 py-2.5 text-sm bg-transparent border-0 outline-none placeholder:opacity-30"
                style={{ color: '#E5E2E1' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(v => !v)}
                className="pb-2.5 pl-3 transition-colors duration-150 cursor-pointer"
                style={{ color: showPassword ? '#F5C518' : '#9A9078' }}
                aria-label={showPassword ? 'Hide password' : 'Show password'}>
                <EyeIcon open={showPassword} />
              </button>
            </div>
          </div>

          {/* isSeller Checkbox */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              role="checkbox"
              id="isSeller"
              aria-checked={form.isSeller}
              onClick={() => setForm(prev => ({ ...prev, isSeller: !prev.isSeller }))}
              className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-colors duration-200 cursor-pointer"
              style={{
                backgroundColor: form.isSeller ? '#F5C518' : 'transparent',
                border: `2px solid ${form.isSeller ? '#F5C518' : '#4E4633'}`,
              }}>
              {form.isSeller && (
                <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 6L5 9L10 3" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            <label htmlFor="isSeller" className="text-sm cursor-pointer select-none"
              onClick={() => setForm(prev => ({ ...prev, isSeller: !prev.isSeller }))}
              style={{ color: '#D1C5AC' }}>
              I want to sell on Snitch
            </label>
          </div>
       
   {/* <a
  href="http://localhost:3000/api/auth/google"
  className="inline-block mt-2 text-sm font-medium underline text-[white] hover:text-[#FFD700] transition-colors duration-200"
>
  Continue with Google
</a> */}
<ContinueWithGoogle />
          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3 text-sm font-semibold rounded tracking-wide transition-opacity duration-150 hover:opacity-90 active:opacity-80 cursor-pointer"
              style={{
                backgroundColor: '#F5C518',
                color: '#1A1100',
              }}>
              Create Account
            </button>
          </div>
        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm" style={{ color: '#9A9078' }}>
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium transition-opacity duration-150 hover:opacity-80"
            style={{ color: '#F5C518' }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../AuthSlice';
import { Code2, Eye, EyeOff } from 'lucide-react';

const loginSchema = z.object({
  emailId: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const Signin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) });

  const Submitted = (data) => {
    dispatch(loginUser(data));
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-(--bg-main) px-4">
      <div className="w-full max-w-sm rounded-2xl border border-(--base-border) bg-(--bg-card1) p-8 space-y-6">
        {/* Brand header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-orange-500 text-white shadow-md shadow-orange-500/20">
            <Code2 size={22} />
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">
            Welcome to CoffeeWithCode
          </h1>
          <p className="text-xs text-(--text-muted)">
            Sign in to continue your coding journey
          </p>
        </div>

        <form onSubmit={handleSubmit(Submitted)} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-medium mb-1">Email Address</label>
            <input
              {...register('emailId')}
              type="email"
              placeholder="you@example.com"
              className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white placeholder-slate-500 outline-none focus:border-orange-500 transition text-xs"
            />
            {errors.emailId && (
              <p className="text-rose-400 text-[11px] mt-1">{errors.emailId.message}</p>
            )}
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                {...register('password')}
                placeholder="••••••••"
                className="w-full px-3 py-2 rounded-lg border border-(--base-border) bg-[#0e121c] text-white placeholder-slate-500 outline-none focus:border-orange-500 transition pr-9 text-xs"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-rose-400 text-[11px] mt-1">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting || loading}
            className="w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 font-medium text-white transition text-xs mt-2 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {error && (
          <div className="p-3 rounded-lg border border-red-900/40 bg-red-950/20 text-red-400 text-xs">
            {error}
          </div>
        )}

        <p className="text-xs text-center text-slate-400 pt-2 border-t border-(--base-border)">
          Don't have an account?{" "}
          <Link to="/signup" className="text-orange-400 hover:underline font-medium">
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signin;
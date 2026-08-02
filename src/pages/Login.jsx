import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { FiMail, FiLock, FiInfo } from 'react-icons/fi';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: 'aarav.sharma@hexavision.in',
      password: 'password123',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
      navigate(from, { replace: true });
    } catch {
      // Handled by AuthContext toast
    } finally {
      setLoading(false);
    }
  };

  const handleDemoFill = (role) => {
    if (role === 'admin') {
      setValue('email', 'aarav.sharma@hexavision.in');
      setValue('password', 'password123');
    } else {
      setValue('email', 'priya.patel@infosys.co.in');
      setValue('password', 'password123');
    }
  };

  return (
    <div className="bg-white">
      <div className="text-center mb-6">
        <h2 className="text-xl font-extrabold text-slate-900">Sign in to Dashboard</h2>
        <p className="text-xs text-slate-500 font-medium mt-1">
          Enter your Indian corporate credentials to access the REST API platform
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          icon={FiMail}
          placeholder="name@company.in"
          error={errors.email?.message}
          required
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address',
            },
          })}
        />

        <Input
          label="Password"
          type="password"
          icon={FiLock}
          placeholder="••••••••"
          error={errors.password?.message}
          required
          {...register('password', {
            required: 'Password is required',
            minLength: { value: 6, message: 'Password must be at least 6 characters' },
          })}
        />

        <div className="flex items-center justify-between text-xs font-semibold">
          <label className="flex items-center text-slate-700 cursor-pointer">
            <input type="checkbox" className="rounded border-slate-300 text-slate-900 focus:ring-slate-900 mr-2" defaultChecked />
            Remember me
          </label>
          <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-slate-900 font-extrabold hover:underline">
            Forgot password?
          </a>
        </div>

        <Button type="submit" variant="primary" loading={loading} className="w-full mt-2">
          Sign In
        </Button>
      </form>

      {/* Demo Credentials Quick-Fill Banner */}
      <div className="mt-6 p-3 bg-slate-50 rounded-lg border border-slate-200">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 mb-2">
          <FiInfo className="text-slate-900" />
          <span>Demo Credentials (India)</span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => handleDemoFill('admin')}
            className="flex-1 text-[11px] font-bold py-1.5 px-2 rounded bg-white border border-slate-300 text-slate-900 hover:bg-slate-100 transition-colors"
          >
            Admin (Aarav)
          </button>
          <button
            type="button"
            onClick={() => handleDemoFill('editor')}
            className="flex-1 text-[11px] font-bold py-1.5 px-2 rounded bg-white border border-slate-300 text-slate-900 hover:bg-slate-100 transition-colors"
          >
            Editor (Priya)
          </button>
        </div>
      </div>

      {/* Switch to Register Link */}
      <div className="mt-6 pt-4 border-t border-slate-200 text-center text-xs font-semibold">
        <span className="text-slate-500">Don't have an account? </span>
        <Link to="/register" className="text-slate-900 font-extrabold hover:underline">
          Create Account / Sign Up
        </Link>
      </div>
    </div>
  );
};

export default Login;

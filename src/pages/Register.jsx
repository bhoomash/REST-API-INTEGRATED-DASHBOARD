import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';
import { Button } from '../components/common/Button';
import { FiUser, FiMail, FiPhone, FiLock } from 'react-icons/fi';

export const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      role: 'Editor',
      password: '',
      confirmPassword: '',
    },
  });

  const passwordVal = watch('password');

  const onSubmit = async (data) => {
    setLoading(true);
    setTimeout(async () => {
      try {
        toast.success(`Account created successfully for ${data.name}!`);
        await login(data.email, data.password);
        navigate('/dashboard', { replace: true });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 500);
  };

  return (
    <div className="bg-white">
      <div className="text-center mb-6">
        <h2 className="text-xl font-extrabold text-slate-900">Create an Account</h2>
        <p className="text-xs text-slate-500 font-medium mt-1">
          Register your Indian enterprise team credentials to access the API portal
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Full Name"
          icon={FiUser}
          placeholder="e.g. Aarav Sharma"
          error={errors.name?.message}
          required
          {...register('name', { required: 'Full name is required' })}
        />

        <Input
          label="Corporate Email Address"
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

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Phone Number"
            icon={FiPhone}
            placeholder="+91 98201 45678"
            error={errors.phone?.message}
            required
            {...register('phone', { required: 'Phone is required' })}
          />
          <Select
            label="Requested Role"
            options={['Admin', 'Editor', 'Viewer']}
            {...register('role')}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Password"
            type="password"
            icon={FiLock}
            placeholder="••••••••"
            error={errors.password?.message}
            required
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'Minimum 6 characters' },
            })}
          />
          <Input
            label="Confirm Password"
            type="password"
            icon={FiLock}
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            required
            {...register('confirmPassword', {
              required: 'Confirm password is required',
              validate: (val) => val === passwordVal || 'Passwords do not match',
            })}
          />
        </div>

        <div className="flex items-center text-xs font-semibold">
          <label className="flex items-center text-slate-700 cursor-pointer">
            <input type="checkbox" className="rounded border-slate-300 text-slate-900 focus:ring-slate-900 mr-2" required />
            I agree to the Terms of Service & Privacy Policy
          </label>
        </div>

        <Button type="submit" variant="primary" loading={loading} className="w-full mt-2">
          Create Account
        </Button>
      </form>

      {/* Switch to Login Link */}
      <div className="mt-6 pt-4 border-t border-slate-200 text-center text-xs font-semibold">
        <span className="text-slate-500">Already have an account? </span>
        <Link to="/login" className="text-slate-900 font-extrabold hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default Register;

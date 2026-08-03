import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { PageHeader } from '../components/common/PageHeader';
import { Card } from '../components/common/Card';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { Avatar } from '../components/common/Avatar';
import { Badge } from '../components/common/Badge';
import { FiUser, FiMail, FiPhone, FiLock, FiCheckCircle, FiClock } from 'react-icons/fi';

export const Profile = () => {
  const { user, updateUserProfile } = useAuth();
  const [profileLoading, setProfileLoading] = useState(false);
  const [passLoading, setPassLoading] = useState(false);

  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    formState: { errors: profileErrors },
  } = useForm({
    defaultValues: {
      name: user?.name || 'Aarav Sharma',
      email: user?.email || 'aarav.sharma@hexavision.in',
      phone: user?.phone || '+91 98201 45678',
    },
  });

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    reset: resetPassword,
    watch,
    formState: { errors: passErrors },
  } = useForm();

  const onUpdateProfile = async (data) => {
    setProfileLoading(true);
    setTimeout(() => {
      updateUserProfile(data);
      setProfileLoading(false);
    }, 400);
  };

  const onChangePassword = async (_data) => {
    setPassLoading(true);
    setTimeout(() => {
      toast.success('Password updated successfully.');
      resetPassword();
      setPassLoading(false);
    }, 400);
  };

  const newPasswordVal = watch('newPassword');

  return (
    <div className="bg-white">
      <PageHeader
        title="User Profile Settings"
        description="Manage your account preferences, personal credentials, and security history."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Account Summary Card */}
        <div>
          <Card bodyClassName="p-6 text-center">
            <div className="flex flex-col items-center">
              <Avatar src={user?.avatar} name={user?.name || 'Aarav Sharma'} size="xl" className="mb-3" />
              <h3 className="text-lg font-extrabold text-slate-900">{user?.name || 'Aarav Sharma'}</h3>
              <p className="text-xs text-slate-500 font-medium mb-3">{user?.email || 'aarav.sharma@hexavision.in'}</p>
              <div className="flex gap-2">
                <Badge variant="info">{user?.role || 'Admin'}</Badge>
                <Badge variant="success">Active Session</Badge>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200 text-xs text-left space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Account ID:</span>
                <span className="font-mono font-bold text-slate-900">{user?.id || 'usr-101'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">2FA Security:</span>
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <FiCheckCircle /> Enabled
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Member Since:</span>
                <span className="text-slate-900 font-semibold">Jan 15, 2024</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right 2 Columns: Edit Profile & Security Forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Details Form */}
          <Card title="Personal Information" subtitle="Update your account details and contact email">
            <form onSubmit={handleSubmitProfile(onUpdateProfile)} className="space-y-4">
              <Input
                label="Full Name"
                icon={FiUser}
                error={profileErrors.name?.message}
                required
                {...registerProfile('name', { required: 'Name is required' })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Email Address"
                  type="email"
                  icon={FiMail}
                  error={profileErrors.email?.message}
                  required
                  {...registerProfile('email', { required: 'Email is required' })}
                />
                <Input
                  label="Phone Number"
                  icon={FiPhone}
                  error={profileErrors.phone?.message}
                  {...registerProfile('phone')}
                />
              </div>

              <div className="pt-2 flex justify-end">
                <Button type="submit" variant="primary" loading={profileLoading}>
                  Save Profile Changes
                </Button>
              </div>
            </form>
          </Card>

          {/* Change Password Form */}
          <Card title="Change Password" subtitle="Ensure your account uses a strong, unique security key">
            <form onSubmit={handleSubmitPassword(onChangePassword)} className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                icon={FiLock}
                error={passErrors.currentPassword?.message}
                required
                {...registerPassword('currentPassword', { required: 'Current password is required' })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="New Password"
                  type="password"
                  icon={FiLock}
                  error={passErrors.newPassword?.message}
                  required
                  {...registerPassword('newPassword', {
                    required: 'New password is required',
                    minLength: { value: 6, message: 'Minimum 6 characters' },
                  })}
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  icon={FiLock}
                  error={passErrors.confirmPassword?.message}
                  required
                  {...registerPassword('confirmPassword', {
                    required: 'Please confirm password',
                    validate: (value) => value === newPasswordVal || 'Passwords do not match',
                  })}
                />
              </div>

              <div className="pt-2 flex justify-end">
                <Button type="submit" variant="outline" loading={passLoading}>
                  Update Password
                </Button>
              </div>
            </form>
          </Card>

          {/* Login Activity Timeline */}
          <Card title="Recent Security Activity" subtitle="Log of recent authentication events for this account">
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex items-center gap-3">
                  <FiCheckCircle className="text-emerald-600 h-4 w-4 shrink-0" />
                  <div>
                    <p className="font-extrabold text-slate-900">Interactive Login (Chrome / Windows)</p>
                    <p className="text-[10px] text-slate-500 font-medium">IP: 103.22.14.88 • Bengaluru, Karnataka, India</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-900 font-bold">Just now</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex items-center gap-3">
                  <FiClock className="text-slate-700 h-4 w-4 shrink-0" />
                  <div>
                    <p className="font-extrabold text-slate-900">JWT Token Refresh</p>
                    <p className="text-[10px] text-slate-500 font-medium">REST API Gateway • Mumbai Data Center</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-500 font-medium">2 hours ago</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;

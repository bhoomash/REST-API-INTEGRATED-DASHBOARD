import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { PageHeader } from '../components/common/PageHeader';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { FiCheck } from 'react-icons/fi';

export const Settings = () => {
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    pushNotifications: true,
    weeklyReport: false,
    securityDigest: true,
  });

  const [saving, setSaving] = useState(false);

  const handleToggle = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSaveSettings = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success('System preferences saved successfully.');
    }, 300);
  };

  return (
    <div className="bg-white">
      <PageHeader
        title="Platform & System Settings"
        description="Configure telemetry preferences, notification rules, and API authorization keys."
      />

      <div className="space-y-6 max-w-4xl">
        {/* Notifications Preference */}
        <Card title="Notification Preferences" subtitle="Control system alerts, email digests, and security warnings">
          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-3 flex items-center justify-between">
              <div>
                <p className="font-extrabold text-slate-900">Email System Alerts</p>
                <p className="text-slate-500 font-medium">Receive critical 500 server errors and security alerts via email</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.emailAlerts}
                onChange={() => handleToggle('emailAlerts')}
                className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer"
              />
            </div>

            <div className="py-3 flex items-center justify-between">
              <div>
                <p className="font-extrabold text-slate-900">Push Notifications</p>
                <p className="text-slate-500 font-medium">Browser push notifications for new user logins and orders</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.pushNotifications}
                onChange={() => handleToggle('pushNotifications')}
                className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer"
              />
            </div>

            <div className="py-3 flex items-center justify-between">
              <div>
                <p className="font-extrabold text-slate-900">Weekly Executive Digest</p>
                <p className="text-slate-500 font-medium">Automated PDF summary of revenue trends sent every Monday morning</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.weeklyReport}
                onChange={() => handleToggle('weeklyReport')}
                className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer"
              />
            </div>
          </div>
        </Card>

        {/* API Credentials */}
        <Card title="API Keys & Access Tokens" subtitle="Manage REST API authorization keys for external integrations">
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-extrabold text-slate-900 mb-1">
                Active Secret API Token
              </label>
              <div className="flex gap-2">
                <input
                  type="password"
                  readOnly
                  value="hv_live_98a76f54d32e10bc9876543210fe"
                  className="flex-1 font-mono text-xs p-2 rounded-lg border border-slate-300 bg-white text-slate-900 font-bold"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText('hv_live_98a76f54d32e10bc9876543210fe');
                    toast.success('API Key copied to clipboard');
                  }}
                >
                  Copy Key
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button variant="primary" icon={FiCheck} onClick={handleSaveSettings} loading={saving}>
            Save All Preferences
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

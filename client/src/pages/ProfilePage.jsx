import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, MapPin, Lock, Trash2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { apiRequest } from '../utils/api';

export default function ProfilePage() {
  const { user, addresses, loading: authLoading, refreshProfile } = useAuth();
  const { notify } = useStore();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const [newAddr, setNewAddr] = useState({
    label: 'Home',
    full_name: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
  });

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/auth');
      return;
    }
    setName(user.name || '');
    setPhone(user.phone || '');
  }, [user, authLoading, navigate]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify({
          name,
          phone,
          ...(newPassword ? { currentPassword, newPassword } : {}),
        }),
      });
      setCurrentPassword('');
      setNewPassword('');
      await refreshProfile();
      notify('Profile updated successfully!');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/auth/addresses', {
        method: 'POST',
        body: JSON.stringify(newAddr),
      });
      setNewAddr({
        label: 'Home',
        full_name: '',
        phone: '',
        line1: '',
        line2: '',
        city: '',
        state: '',
        pincode: '',
      });
      await refreshProfile();
      notify('Address added!');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteAddress = async (id) => {
    await apiRequest(`/auth/addresses/${id}`, { method: 'DELETE' });
    await refreshProfile();
    notify('Address deleted.', 'info');
  };

  const handleSetDefault = async (id) => {
    await apiRequest(`/auth/addresses/${id}/default`, { method: 'PATCH' });
    await refreshProfile();
    notify('Default address updated.');
  };

  if (!user) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <h1 className="text-2xl font-extrabold text-slate-900">Account Settings &amp; Addresses</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Profile & Password */}
        <form
          onSubmit={handleUpdateProfile}
          className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 h-fit"
        >
          <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <User className="w-5 h-5 text-amber-500" /> Personal Details
          </h2>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Email Address</label>
            <input
              disabled
              value={user.email}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 bg-slate-50 text-slate-500 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Phone Number</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" /> Change Password (Optional)
            </h3>
            <input
              type="password"
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl"
            />
            <input
              type="password"
              placeholder="New Password (min 6 chars)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold shadow-sm"
          >
            {saving ? 'Saving...' : 'Save Profile Changes'}
          </button>
        </form>

        {/* Saved Addresses */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-5">
          <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-amber-500" /> Saved Shipping Addresses
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className={`p-4 rounded-2xl border ${
                  addr.is_default ? 'border-emerald-400 bg-emerald-50/40' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold uppercase bg-slate-200 px-2 py-0.5 rounded">
                    {addr.label}
                  </span>
                  {addr.is_default ? (
                    <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Default
                    </span>
                  ) : (
                    <button
                      onClick={() => handleSetDefault(addr.id)}
                      className="text-[11px] font-semibold text-indigo-600 hover:underline"
                    >
                      Set Default
                    </button>
                  )}
                </div>
                <div className="font-bold text-sm text-slate-900">{addr.full_name}</div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {addr.line1}, {addr.city}, {addr.state} - {addr.pincode}
                </div>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
                  <span>{addr.phone}</span>
                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="text-rose-500 hover:text-rose-700"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddAddress} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Add New Address
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                required
                placeholder="Full Name"
                value={newAddr.full_name}
                onChange={(e) => setNewAddr({ ...newAddr, full_name: e.target.value })}
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
              />
              <input
                required
                placeholder="Phone"
                value={newAddr.phone}
                onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
              />
              <input
                placeholder="Label (Home/Work)"
                value={newAddr.label}
                onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
              />
            </div>
            <input
              required
              placeholder="Address Line 1"
              value={newAddr.line1}
              onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                required
                placeholder="City"
                value={newAddr.city}
                onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
              />
              <input
                required
                placeholder="State"
                value={newAddr.state}
                onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
              />
              <input
                required
                placeholder="Pincode"
                value={newAddr.pincode}
                onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
              />
            </div>
            <button type="submit" className="bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2 rounded-xl">
              Save Address
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

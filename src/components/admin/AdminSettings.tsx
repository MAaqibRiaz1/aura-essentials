import { useState } from 'react';

export default function AdminSettings() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setMessage('');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setMessage('');
      return;
    }

    localStorage.setItem('adminPassword', password);
    setMessage('Password successfully changed.');
    setError('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your admin account preferences.</p>
      </div>

      <div className="bg-[#12131A] border border-white/10 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Security</h2>
        
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0B0C10] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#8A2BE2]"
              placeholder="Enter new password"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-[#0B0C10] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#8A2BE2]"
              placeholder="Confirm new password"
            />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}
          {message && <p className="text-[#00F0FF] text-sm">{message}</p>}

          <button
            type="submit"
            className="mt-4 px-6 py-3 bg-[#8A2BE2] hover:bg-[#8A2BE2]/80 text-white font-medium rounded-lg transition-colors"
          >
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
}

import { useState } from 'react';

const ADMIN_USER = 'BIGE';
const ADMIN_PASS = '2020';

export default function AdminPanel({ cart, onClose }) {
  return (
    <div className="fixed inset-0 z-[80] bg-cream-50 overflow-y-auto">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-cream-300">
          <div className="flex items-center gap-3">
            <svg width="32" height="32" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="17" fill="#d16a47" />
              <circle cx="18" cy="18" r="4" fill="#fbfaf9" />
              <circle cx="18" cy="18" r="1.5" fill="#d16a47" />
            </svg>
            <div>
              <h1 className="font-serif text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-sm text-ink/50">Second Chance Records</p>
            </div>
          </div>
          <button onClick={onClose} className="flex items-center gap-2 text-sm text-ink/60 hover:text-terra transition-colors font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Log Out
          </button>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Cart Items (session)" value={cart.length} />
          <StatCard label="Discogs Listings" value="--" />
          <StatCard label="IG Posts Loaded" value="0" />
          <StatCard label="Status" value="Online" color="text-green-600" />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-cream-200 mb-8">
          <h2 className="font-serif text-lg font-bold mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <QuickLink href="https://www.discogs.com/seller/SecondChance_Records/profile" label="Manage Discogs Inventory" />
            <QuickLink href="https://www.instagram.com/second_chance_recordspdx" label="Instagram Profile" />
            <QuickLink href="https://www.facebook.com/secondchancerecordspdx" label="Facebook Page" />
          </div>
        </div>

        {/* Site Config */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-cream-200 mb-8">
          <h2 className="font-serif text-lg font-bold mb-4">Site Configuration</h2>
          <div className="space-y-3 text-sm">
            <ConfigRow label="Discogs Seller" value="SecondChance_Records" />
            <ConfigRow label="Records Per Page" value="20" />
            <ConfigRow label="Instagram Handle" value="@second_chance_recordspdx" />
            <ConfigRow label="Location" value="5744 E Burnside St, Suite 104, Portland OR" last />
          </div>
        </div>

        {/* Cart contents */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-cream-200">
          <h2 className="font-serif text-lg font-bold mb-4">Current Cart Contents</h2>
          {cart.length === 0 ? (
            <p className="text-sm text-ink/40">No items in cart.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-cream-200">
                  <th className="py-2 font-medium">Title</th>
                  <th className="py-2 font-medium">Artist</th>
                  <th className="py-2 font-medium text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id} className="border-b border-cream-100">
                    <td className="py-2">{item.title || 'Untitled'}</td>
                    <td className="py-2 text-ink/60">{item.artist || '--'}</td>
                    <td className="py-2 text-right font-medium text-terra">${item.price || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export function AdminLoginModal({ open, onClose, onSuccess }) {
  const [error, setError] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    if (form.get('username') === ADMIN_USER && form.get('password') === ADMIN_PASS) {
      setError(false);
      onSuccess();
    } else {
      setError(true);
    }
  }

  if (!open) return null;

  return (
    <div className={`admin-login-overlay fixed inset-0 z-[70] bg-black/50 flex items-center justify-center ${open ? 'open' : ''}`} onClick={onClose}>
      <div className={`admin-login-modal bg-cream-50 rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-8`} onClick={(e) => e.stopPropagation()}>
        <div className="text-center mb-6">
          <svg className="w-10 h-10 mx-auto mb-3 text-terra" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 14a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7Z"/>
          </svg>
          <h3 className="font-serif text-xl font-bold">Admin Login</h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="admin-user" className="block text-sm font-medium mb-1">Username</label>
            <input id="admin-user" name="username" type="text" autoComplete="username" required
              className="w-full px-4 py-2.5 rounded-lg border border-cream-300 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-terra/40 focus:border-terra transition-colors" />
          </div>
          <div className="mb-4">
            <label htmlFor="admin-pass" className="block text-sm font-medium mb-1">Password</label>
            <input id="admin-pass" name="password" type="password" autoComplete="current-password" required
              className="w-full px-4 py-2.5 rounded-lg border border-cream-300 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-terra/40 focus:border-terra transition-colors" />
          </div>
          {error && <p className="text-red-500 text-sm mb-3">Invalid username or password.</p>}
          <button type="submit" className="w-full bg-terra text-white py-2.5 rounded-lg font-medium hover:bg-terra-dark transition-colors">Log In</button>
        </form>
        <button onClick={onClose} className="mt-4 w-full text-sm text-ink/50 hover:text-ink transition-colors">Cancel</button>
      </div>
    </div>
  );
}

function StatCard({ label, value, color = 'text-terra' }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-cream-200">
      <p className="text-xs text-ink/50 uppercase tracking-wide mb-1">{label}</p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

function QuickLink({ href, label }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="flex items-center gap-3 p-3 rounded-lg border border-cream-200 hover:border-terra hover:bg-terra/5 transition-colors">
      <span className="text-sm font-medium">{label}</span>
    </a>
  );
}

function ConfigRow({ label, value, last = false }) {
  return (
    <div className={`flex justify-between py-2 ${last ? '' : 'border-b border-cream-100'}`}>
      <span className="text-ink/60">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

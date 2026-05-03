import { useState } from 'react';
import { useRouter } from 'next/router';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back!');
      router.push('/');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1117] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-[#4f7fff] rounded-2xl flex items-center justify-center font-bold text-white text-sm mx-auto mb-4">
            619
          </div>
          <h1 className="text-xl font-semibold text-[#e8eaf0]">619 INVENTORY</h1>
          <p className="text-[#5a6180] text-sm mt-1">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              placeholder="admin@619inventory.com"
              className="input"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              placeholder="••••••••"
              className="input"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center py-2.5 text-sm"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-4 p-3 bg-[#1e2538] rounded-lg border border-[#2a3450]">
          <p className="text-[11px] text-[#5a6180] text-center mb-1.5">Demo credentials</p>
          <div className="space-y-1 text-[11px]">
            {[
              ['Admin', 'admin@619inventory.com', 'Admin@619'],
              ['Manager', 'manager@619inventory.com', 'Admin@619'],
              ['Staff', 'sales@619inventory.com', 'Admin@619'],
            ].map(([role, email, pass]) => (
              <button
                key={role}
                onClick={() => setForm({ email, password: pass })}
                className="flex items-center gap-2 w-full hover:bg-[#252d42] px-2 py-1 rounded transition-colors"
              >
                <span className="text-[#4f7fff] font-medium">{role}:</span>
                <span className="text-[#8b92a8]">{email}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Login.getLayout = (page) => page;

import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ShieldCheck,
  Eye,
  EyeOff,
  AlertCircle,
  ExternalLink,
  LogOut,
  LayoutDashboard,
  SlidersHorizontal,
} from 'lucide-react';
import PageBanner from './PageBanner';
import Reveal from './Reveal';
import { useSite } from '../context/SiteContext';

export default function AdminShell({ title, subtitle, breadcrumbLabel, children }) {
  const location = useLocation();
  const { isAdmin, loginAdmin, logoutAdmin } = useSite();

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      await loginAdmin(password);
      setPassword('');
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setLoggingIn(false);
    }
  }

  if (!isAdmin) {
    return (
      <div>
        <PageBanner
          breadcrumbs={[{ label: 'Admin Panel' }]}
          title="Admin Login"
          subtitle="Sign in to access the Admin Dashboard, manage images, contact details, and submissions."
        />
        <section className="bg-white">
          <Reveal className="kroda-container py-12 max-w-lg">
            <form onSubmit={handleLogin} className="border border-[#cbd5e1] bg-white p-6 sm:p-8 flex flex-col gap-5 kroda-card-lift">
              <div className="flex items-center gap-2.5 border-b border-[#cbd5e1] pb-4">
                <ShieldCheck className="w-5 h-5 text-[#1b75bc]" />
                <h2 className="font-heading text-[22px] font-medium text-[#0b2545]">
                  Administrator Sign In
                </h2>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1.5">
                  Administrator Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full border border-[#cbd5e1] focus:border-[#1b75bc] focus:outline-none px-3.5 py-2.5 pr-11 text-[15px]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#0b2545] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-[13px] text-[#64748b] mt-1.5">
                  Configured via server environment variable (<code>ADMIN_PASSWORD</code>).
                </p>
              </div>

              {loginError && (
                <div className="flex items-start gap-2 p-3.5 text-[14px] bg-red-50 border border-red-300 text-red-900">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={loggingIn}
                  className="bg-[var(--kroda-blue)] hover:opacity-95 disabled:opacity-60 text-white py-3 px-6 rounded-[4px] text-[15px] transition-colors cursor-pointer"
                >
                  {loggingIn ? 'Authenticating...' : 'Sign In as Admin'}
                </button>
                <Link to="/" className="text-[14px] text-[#1b75bc] hover:underline">
                  ← Back to Website
                </Link>
              </div>
            </form>
          </Reveal>
        </section>
      </div>
    );
  }

  const isManagePage =
    location.pathname.startsWith('/admin/manage') || location.pathname.startsWith('/manage');

  return (
    <div className="bg-white min-h-[82vh]">
      <PageBanner
        breadcrumbs={[
          { label: 'Admin', to: '/admin' },
          ...(breadcrumbLabel ? [{ label: breadcrumbLabel }] : []),
        ]}
        title={title}
        subtitle={subtitle}
      />

      {/* Top Admin Navigation Bar between Dashboard & Manage */}
      <div
        className="sticky z-40 bg-[#f2f5f9] border-b border-[#cbd5e1] shadow-sm"
        style={{ top: 'var(--kroda-header-h, 0px)' }}
      >
        <div className="kroda-container py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/admin"
              className={`inline-flex items-center gap-2 px-4 py-2 text-[14px] font-medium rounded-[4px] border transition-colors ${!isManagePage
                ? 'bg-[var(--kroda-navy)] text-white border-[var(--kroda-navy)]'
                : 'bg-white text-[#0b2545] border-[#cbd5e1] hover:border-[#1b75bc]'
                }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>
            <Link
              to="/admin/manage?tab=submissions"
              className={`inline-flex items-center gap-2 px-4 py-2 text-[14px] font-medium rounded-[4px] border transition-colors ${isManagePage
                ? 'bg-[var(--kroda-navy)] text-white border-[var(--kroda-navy)]'
                : 'bg-white text-[#0b2545] border-[#cbd5e1] hover:border-[#1b75bc]'
                }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Manage Content
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[14px] text-[#1b75bc] hover:underline"
            >
              <ExternalLink className="w-4 h-4" /> View Live Site
            </Link>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 text-[14px] border border-[#cbd5e1] bg-white hover:border-red-400 hover:text-red-700 text-[#0b2545] px-3.5 py-1.5 rounded-[4px] cursor-pointer transition-colors"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </div>

      <div key={location.pathname + location.search} className="animate-page-enter">
        {children}
      </div>
    </div>
  );
}

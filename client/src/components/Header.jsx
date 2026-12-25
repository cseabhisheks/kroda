import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone, Pencil, LogOut, Moon, Sun } from 'lucide-react';
import { SERVICE_DIVISIONS, COMPANY_INFO } from '../data/abhiData';
import { useSite } from '../context/SiteContext';

export default function Header() {
  const { settings, isAdmin, isDark, toggleDarkMode, logoutAdmin } = useSite();
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null); // 'services' | 'about' | null
  const [activeDivisionSlug, setActiveDivisionSlug] = useState(SERVICE_DIVISIONS[0].slug);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  const isHome = location.pathname === '/';
  const isOverlayHeader = isHome && !scrolled && !openMenu && !mobileOpen;

  const activeDivision =
    SERVICE_DIVISIONS.find((d) => d.slug === activeDivisionSlug) || SERVICE_DIVISIONS[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const updateHeight = () => {
      document.documentElement.style.setProperty('--abhi-header-h', `${el.offsetHeight}px`);
    };
    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    window.addEventListener('resize', updateHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, [isAdmin]);

  const isActive = (prefix) =>
    prefix === '/' ? location.pathname === '/' : location.pathname.startsWith(prefix);

  return (
    <header
      ref={headerRef}
      className={`${
        isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } z-50 transition-all duration-300 ${
        isOverlayHeader
          ? 'bg-gradient-to-b from-[#0b2545]/85 via-[#0b2545]/50 to-transparent border-0 shadow-none'
          : 'bg-white border-b border-[#cbd5e1] shadow-sm'
      }`}
    >
      {/* Admin Mode Quick Bar */}
      {isAdmin && (
        <div className="bg-[#f7941d] text-[#0b2545] text-[13px] font-medium">
          <div className="abhi-container py-1.5 flex flex-wrap items-center justify-between gap-3">
            <span>Admin Mode Active — Quick edit options enabled across the site</span>
            <div className="flex items-center gap-4">
              <Link to="/admin" className="inline-flex items-center gap-1 underline">
                Dashboard
              </Link>
              <Link to="/admin/manage?tab=images" className="inline-flex items-center gap-1 underline">
                <Pencil className="w-3.5 h-3.5" /> Edit Images
              </Link>
              <Link to="/admin/manage?tab=contact" className="inline-flex items-center gap-1 underline">
                <Pencil className="w-3.5 h-3.5" /> Edit Contact
              </Link>
              <button
                type="button"
                onClick={logoutAdmin}
                className="inline-flex items-center gap-1 underline cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Utility Bar */}
      <div
        className={`text-[12px] sm:text-[13px] transition-colors ${
          isOverlayHeader
            ? 'bg-transparent text-white/90 border-0'
            : 'bg-[var(--abhi-navy)] text-white'
        }`}
      >
        <div className="abhi-container flex flex-wrap items-center justify-between sm:justify-end gap-x-4 gap-y-1.5 sm:gap-8 py-2 sm:py-2.5">
          <Link to="/technology/verification-platform" className="hover:text-[#f7941d] transition-colors">
            Tech Stack
          </Link>
          <a
            href={COMPANY_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#f7941d] transition-colors"
          >
            GitHub
          </a>
          <Link to="/contact" className="hover:text-[#f7941d] transition-colors">
            Contact
          </Link>
          <Link to="/admin" className="hover:text-[#f7941d] transition-colors">
            {isAdmin ? 'Admin Panel' : 'Admin'}
          </Link>
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1 hover:text-[#f7941d] transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className={isOverlayHeader ? 'bg-transparent' : 'bg-white'}>
        <div className="abhi-container flex items-center justify-between gap-6 py-3.5">
          <Link
            to="/"
            className={`flex items-center shrink-0 ${
              isDark || isOverlayHeader ? 'bg-white logo-badge px-2.5 py-1 rounded-[4px]' : ''
            }`}
            aria-label="DevMagnets Home"
          >
            <img
              src={
                !settings.images.logoUrl || settings.images.logoUrl.includes('kroda-logo')
                  ? '/abhi-logo.png'
                  : settings.images.logoUrl
              }
              onError={(e) => {
                if (!e.currentTarget.src.endsWith('/abhi-logo.png')) {
                  e.currentTarget.src = '/abhi-logo.png';
                }
              }}
              alt="DevMagnets – Abhishek Kumar Singh"
              className={`h-8 sm:h-11 w-auto object-contain ${
                isDark || isOverlayHeader ? '' : 'mix-blend-multiply'
              }`}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'about' ? null : 'about')}
                className={`font-heading text-[15px] font-medium flex items-center gap-1 transition-colors cursor-pointer ${isActive('/about') ||
                  isActive('/our-mission') ||
                  isActive('/our-values') ||
                  isActive('/why-choose-us') ||
                  isActive('/our-approach')
                  ? 'text-[#f7941d]'
                  : isOverlayHeader
                    ? 'text-white hover:text-[#f7941d]'
                    : 'text-[#0b2545] hover:text-[#1b75bc]'
                  }`}
              >
                About Us <ChevronDown className="w-4 h-4" />
              </button>

              {openMenu === 'about' && (
                <div className="absolute left-0 top-full mt-4 w-72 bg-white border border-[#cbd5e1] shadow-lg p-4 z-50">
                  <div className="flex flex-col divide-y divide-[#cbd5e1]">
                    <Link to="/about" className="py-2.5 text-[15px] text-[#222] hover:text-[#1b75bc]">
                      Company Overview
                    </Link>
                    <Link to="/our-mission" className="py-2.5 text-[15px] text-[#222] hover:text-[#1b75bc]">
                      Our Mission &amp; Vision
                    </Link>
                    <Link to="/our-values" className="py-2.5 text-[15px] text-[#222] hover:text-[#1b75bc]">
                      Our Values
                    </Link>
                    <Link to="/why-choose-us" className="py-2.5 text-[15px] text-[#222] hover:text-[#1b75bc]">
                      Why Choose Us
                    </Link>
                    <Link to="/our-approach" className="py-2.5 text-[15px] text-[#222] hover:text-[#1b75bc]">
                      Our Approach
                    </Link>
                    <Link to="/about/leadership" className="py-2.5 text-[15px] text-[#222] hover:text-[#1b75bc]">
                      Leadership Team
                    </Link>
                    <Link to="/about/network" className="py-2.5 text-[15px] text-[#222] hover:text-[#1b75bc]">
                      Pan-India Network
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              className={`font-heading text-[15px] font-medium flex items-center gap-1 transition-colors cursor-pointer ${isActive('/services') || isActive('/our-services') || isActive('/businesses')
                ? 'text-[#f7941d]'
                : isOverlayHeader
                  ? 'text-white hover:text-[#f7941d]'
                  : 'text-[#0b2545] hover:text-[#1b75bc]'
                }`}
            >
              Services <ChevronDown className="w-4 h-4" />
            </button>

            <Link
              to="/industries"
              className={`font-heading text-[15px] font-medium transition-colors ${isActive('/industries')
                ? 'text-[#f7941d]'
                : isOverlayHeader
                  ? 'text-white hover:text-[#f7941d]'
                  : 'text-[#0b2545] hover:text-[#1b75bc]'
                }`}
            >
              Industries
            </Link>

            <Link
              to="/technology"
              className={`font-heading text-[15px] font-medium transition-colors ${isActive('/technology')
                ? 'text-[#f7941d]'
                : isOverlayHeader
                  ? 'text-white hover:text-[#f7941d]'
                  : 'text-[#0b2545] hover:text-[#1b75bc]'
                }`}
            >
              Technology
            </Link>

            <Link
              to="/clients"
              className={`font-heading text-[15px] font-medium transition-colors ${isActive('/clients')
                ? 'text-[#f7941d]'
                : isOverlayHeader
                  ? 'text-white hover:text-[#f7941d]'
                  : 'text-[#0b2545] hover:text-[#1b75bc]'
                }`}
            >
              Projects
            </Link>

            <Link
              to="/careers"
              className={`font-heading text-[15px] font-medium transition-colors ${isActive('/careers')
                ? 'text-[#f7941d]'
                : isOverlayHeader
                  ? 'text-white hover:text-[#f7941d]'
                  : 'text-[#0b2545] hover:text-[#1b75bc]'
                }`}
            >
              Careers
            </Link>

            <Link
              to="/request-a-quote"
              className="bg-[var(--abhi-blue)] hover:opacity-90 text-white text-[15px] px-5 py-3 rounded-[4px] transition-colors shrink-0"
            >
              Request a Quote
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className={`lg:hidden p-2 rounded-[4px] border ${
              isOverlayHeader
                ? 'text-white border-white/40 bg-[#0b2545]/40'
                : 'text-[#0b2545] border-[#cbd5e1]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Services Mega Menu (matching Figma 1:201) */}
      {openMenu === 'services' && (
        <div className="hidden lg:block bg-white border-t border-[#cbd5e1] shadow-xl">
          <div className="abhi-container py-10">
            <div className="grid grid-cols-12 gap-10 items-start">
              {/* Left Column: 8 Service Divisions (13.1 - 13.8) */}
              <div className="col-span-4 flex flex-col">
                <div className="flex items-center justify-between pb-3 border-b border-[#cbd5e1]">
                  <span className="font-heading text-[13px] uppercase tracking-wider text-[#64748b]">
                    Service Divisions
                  </span>
                  <Link
                    to="/our-services"
                    className="text-[13px] text-[#1b75bc] hover:underline font-medium"
                  >
                    View all services →
                  </Link>
                </div>
                {SERVICE_DIVISIONS.map((div) => {
                  const selected = div.slug === activeDivision.slug;
                  return (
                    <button
                      key={div.slug}
                      type="button"
                      onMouseEnter={() => setActiveDivisionSlug(div.slug)}
                      onClick={() => setActiveDivisionSlug(div.slug)}
                      className={`text-left py-2.5 border-b border-[#cbd5e1] text-[15px] flex items-center justify-between transition-colors cursor-pointer ${selected ? 'text-[#1b75bc] font-semibold' : 'text-[#222] hover:text-[#1b75bc]'
                        }`}
                    >
                      <span>{div.title}</span>
                      <span className="text-[12px] text-[#64748b]">{div.code}</span>
                    </button>
                  );
                })}
              </div>

              {/* Middle Column: Sub-services of hovered/selected division */}
              <div className="col-span-4 flex flex-col">
                <div className="pb-3 border-b border-[#cbd5e1]">
                  <span className="font-heading text-[13px] uppercase tracking-wider text-[#64748b]">
                    {activeDivision.title}
                  </span>
                </div>
                {activeDivision.subServices.map((sub) => (
                  <Link
                    key={sub.slug}
                    to={`/services/${activeDivision.slug}/${sub.slug}`}
                    className="py-2.5 border-b border-[#cbd5e1] text-[15px] text-[#222] hover:text-[#1b75bc] transition-colors"
                  >
                    {sub.title}
                  </Link>
                ))}
              </div>

              {/* Right Column: Promo Card (matching Figma 1:245) */}
              <div className="border-2 border-gray-200 p-2 col-span-4 flex flex-col gap-3">
                <p className="font-heading text-[15px] font-medium text-[#0b2545] bg-white/90 px-3 py-1.5 leading-snug">Preview</p>
                <div className="bg-[#c9d8ea] h-[200px] p-5 flex flex-col justify-between border border-[#cbd5e1] relative overflow-hidden">
                  {settings.images.divisionImages?.[activeDivision.slug] && (
                    <img
                      src={settings.images.divisionImages[activeDivision.slug]}
                      alt={activeDivision.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="text-[12px] font-medium text-[#0b2545] bg-white/90 px-2.5 py-0.5 uppercase tracking-wider">
                      {activeDivision.code} — Division
                    </span>
                    {isAdmin && (
                      <Link
                        to="/admin?tab=images"
                        className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[11px] font-medium px-2 py-0.5 rounded-[4px]"
                      >
                        <Pencil className="w-3 h-3" /> Edit
                      </Link>
                    )}
                  </div>
                  <p className="relative z-10 font-heading text-[20px] font-medium text-[#0b2545] bg-white/90 px-3 py-1.5 leading-snug">
                    {activeDivision.title}
                  </p>
                </div>
                <p className="text-[15px] text-[#222] leading-relaxed">{activeDivision.summary}</p>
                <div>
                  <Link
                    to={`/services/${activeDivision.slug}`}
                    className="inline-block bg-[#1b75bc] hover:bg-[#145d96] text-white text-[15px] px-6 py-3 rounded-[4px] transition-colors"
                  >
                    View division
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#cbd5e1] max-h-[80vh] overflow-y-auto">
          <div className="abhi-container py-5 flex flex-col gap-4">
            <div className="flex flex-col gap-2 border-b border-[#cbd5e1] pb-4">
              <p className="font-heading text-[13px] uppercase text-[#64748b]">About Abhi</p>
              <Link to="/about" className="py-1 text-[16px] text-[#0b2545]">About Us</Link>
              <Link to="/our-mission" className="py-1 text-[16px] text-[#0b2545]">Our Mission</Link>
              <Link to="/our-values" className="py-1 text-[16px] text-[#0b2545]">Our Values</Link>
              <Link to="/why-choose-us" className="py-1 text-[16px] text-[#0b2545]">Why Choose Us</Link>
              <Link to="/our-approach" className="py-1 text-[16px] text-[#0b2545]">Our Approach</Link>
              <Link to="/about/leadership" className="py-1 text-[16px] text-[#0b2545]">Leadership</Link>
              <Link to="/about/network" className="py-1 text-[16px] text-[#0b2545]">Pan-India Network</Link>
            </div>

            <div className="flex flex-col gap-2 border-b border-[#cbd5e1] pb-4">
              <p className="font-heading text-[13px] uppercase text-[#64748b]">Services</p>
              <Link to="/our-services" className="py-1 text-[16px] font-medium text-[#1b75bc]">
                All Services Overview
              </Link>
              {SERVICE_DIVISIONS.map((div) => (
                <Link key={div.slug} to={`/services/${div.slug}`} className="py-1 text-[15px] text-[#0b2545]">
                  {div.code} – {div.title}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-2 border-b border-[#cbd5e1] pb-4">
              <Link to="/industries" className="py-1 text-[16px] text-[#0b2545]">Industries We Serve</Link>
              <Link to="/technology" className="py-1 text-[16px] text-[#0b2545]">Technology</Link>
              <Link to="/clients" className="py-1 text-[16px] text-[#0b2545]">Our Clients</Link>
              <Link to="/careers" className="py-1 text-[16px] text-[#0b2545]">Careers</Link>
              <Link to="/contact" className="py-1 text-[16px] text-[#0b2545]">Contact Us</Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={`tel:${COMPANY_INFO.phones[0]}`}
                className="flex items-center justify-center gap-2 border border-[#0b2545] text-[#0b2545] py-3 px-4 rounded-[4px] text-[15px]"
              >
                <Phone className="w-4 h-4" /> {COMPANY_INFO.phones[0]}
              </a>
              <Link
                to="/request-a-quote"
                className="text-center bg-[#1b75bc] text-white py-3 px-4 rounded-[4px] text-[15px]"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

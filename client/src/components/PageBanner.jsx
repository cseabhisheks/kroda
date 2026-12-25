import { Link } from 'react-router-dom';

export default function PageBanner({ breadcrumbs = [], title, subtitle }) {
  return (
    <section className="bg-[#0b2545] text-white">
      <div className="kroda-container py-8 sm:py-16 flex flex-col gap-3 sm:gap-4">
        <nav aria-label="Breadcrumb" className="text-[12px] sm:text-[14px] text-slate-300 flex flex-wrap items-center gap-2 animate-fade-in">
          <Link to="/" className="hover:text-[#f7941d]">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="flex items-center gap-2">
              <span>/</span>
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#f7941d]">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="font-heading text-[28px] sm:text-[48px] font-medium leading-tight animate-slide-up">
          {title}
        </h1>
        {subtitle && <p className="text-[15px] sm:text-[17px] text-slate-200 max-w-3xl animate-slide-up">{subtitle}</p>}
      </div>
    </section>
  );
}

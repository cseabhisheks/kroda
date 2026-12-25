import { Link } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export default function HeroBannerWithImage({
  breadcrumbs = [],
  title,
  subtitle,
  imageKey,
  imageUrl: imageUrlProp,
  editTo = '/admin/manage?tab=images&section=brand',
  icon: FallbackIcon,
  primaryCta = { label: 'Explore Our Services →', to: '/our-services' },
  secondaryCta = { label: 'Request a Quote', to: '/request-a-quote' },
  emptyHint = 'Upload a Hero Image in Admin → Images & Hero Slides',
}) {
  const { settings, isAdmin } = useSite();
  const imageUrl =
    imageUrlProp !== undefined ? imageUrlProp : imageKey ? settings.images?.[imageKey] : '';

  return (
    <section className="bg-[var(--kroda-navy)] text-white relative overflow-hidden">
      {imageUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(11,37,69,0.78), rgba(11,37,69,0.88)), url(${imageUrl})`,
          }}
        />
      )}
      <div className="kroda-container relative z-10 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-4 animate-slide-up">
          <nav
            aria-label="Breadcrumb"
            className="text-[12px] sm:text-[14px] text-slate-300 flex flex-wrap items-center gap-2"
          >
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
          <h1 className="font-heading text-[30px] sm:text-[48px] font-medium leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[15px] sm:text-[17px] text-slate-200 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {primaryCta && (
              <Link
                to={primaryCta.to}
                className="bg-[var(--kroda-orange)] hover:opacity-90 text-[#0b2545] font-medium text-[14px] px-5 py-3 rounded-[4px]"
              >
                {primaryCta.label}
              </Link>
            )}
            {secondaryCta && (
              <Link
                to={secondaryCta.to}
                className="border border-white/40 hover:border-white hover:bg-white/10 text-white text-[14px] font-medium px-5 py-3 rounded-[4px]"
              >
                {secondaryCta.label}
              </Link>
            )}
            {isAdmin && (
              <Link
                to={editTo}
                className="inline-flex items-center gap-1.5 bg-white text-[#0b2545] text-[13px] font-medium px-3.5 py-2.5 rounded-[4px]"
              >
                <Pencil className="w-3.5 h-3.5" /> Edit Hero Image
              </Link>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-[#0d1c30]/70 border border-white/20 h-56 sm:h-72 relative overflow-hidden flex items-center justify-center">
            {imageUrl ? (
              <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center gap-2 text-slate-300 px-4 text-center">
                {FallbackIcon && <FallbackIcon className="w-10 h-10 text-[#f7941d]" />}
                <span className="text-[13px]">{emptyHint}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

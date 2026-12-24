export default function CardIcon({ icon: Icon, imageUrl, alt = '', className = '' }) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        className={`w-10 h-10 object-cover border border-[#cbd5e1] shrink-0 bg-white block ${className}`}
      />
    );
  }

  if (!Icon) return null;

  return (
    <div
      className={`w-10 h-10 bg-[#f2f5f9] border border-[#cbd5e1] flex items-center justify-center shrink-0 text-[#1b75bc] ${className}`}
    >
      <Icon className="w-[18px] h-[18px] stroke-[2]" />
    </div>
  );
}

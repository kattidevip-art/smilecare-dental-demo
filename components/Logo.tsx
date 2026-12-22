export default function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-heading sm:text-xl">
      <svg viewBox="0 0 36 36" className="size-9 shrink-0" aria-hidden="true">
        <rect width="36" height="36" rx="11" fill="#087F78" />
        <path
          d="M8.5 13.5h19c0 6.6-4 11.5-9.5 11.5S8.5 20.1 8.5 13.5Z"
          fill="#fff"
        />
        <path d="M18 13.5v11.3M13.2 13.5v9.5M22.8 13.5v9.5" stroke="#087F78" strokeWidth="1.3" />
      </svg>
      SmileCare Dental
    </span>
  );
}

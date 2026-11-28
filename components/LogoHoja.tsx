export default function LogoHoja({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 28c8-4 12-11 12-18-7 0-14 4-18 12 2-6 6-10 12-12-8 2-14 8-16 16 4-2 8-2 10 2Z"
        fill="#2D6A4F"
      />
      <path
        d="M10 22c4-6 10-10 16-12"
        stroke="#95D5B2"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

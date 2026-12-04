interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-9 h-9' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="8"
        className="fill-[#131822] stroke-[#D4AF37]/60 dark:fill-[#131822] dark:stroke-[#D4AF37]/70"
        strokeWidth="1.5"
      />
      <path
        d="M27.5 14.5C25.9 11.9 23.1 10.5 19.8 10.5C14.3 10.5 10.5 14.4 10.5 20C10.5 25.6 14.3 29.5 19.9 29.5C25.2 29.5 29 25.9 29 20.4H20.5"
        stroke="#D4AF37"
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M22.5 16.5L28.5 10.5M28.5 10.5H23.8M28.5 10.5V15.2"
        stroke="#10B981"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

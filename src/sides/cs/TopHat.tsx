/** The very fine hat from the CS console's `hat` command. */
export default function TopHat({ className = "topHat" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 90" aria-hidden="true">
      <ellipse cx="60" cy="78" rx="56" ry="10" fill="#141414" />
      <path d="M26 14 Q60 4 94 14 L90 74 Q60 82 30 74 Z" fill="#1d1d1d" />
      <path d="M29 58 Q60 66 91 58 L90.6 68 Q60 76 29.6 68 Z" fill="#b8352f" />
      <path d="M34 18 Q46 14 52 15 L50 60 Q42 60 36 58 Z" fill="#fff" opacity="0.07" />
    </svg>
  );
}

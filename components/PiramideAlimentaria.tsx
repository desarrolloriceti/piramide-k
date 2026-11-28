export default function PiramideAlimentaria({
  className = "w-full max-w-sm",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 240"
      fill="none"
      className={className}
      role="img"
      aria-label="Pirámide alimentaria"
    >
      <polygon points="140,18 168,62 112,62" fill="#2D6A4F" />
      <polygon points="112,70 168,70 196,118 84,118" fill="#40916C" />
      <polygon points="84,126 196,126 224,174 56,174" fill="#74C69D" />
      <polygon points="56,182 224,182 252,228 28,228" fill="#95D5B2" />
      <text x="140" y="48" textAnchor="middle" fill="white" fontSize="9" fontFamily="Inter, sans-serif">
        Grasas
      </text>
      <text x="140" y="100" textAnchor="middle" fill="white" fontSize="10" fontFamily="Inter, sans-serif">
        Proteínas
      </text>
      <text x="140" y="156" textAnchor="middle" fill="#1B3A2B" fontSize="11" fontFamily="Inter, sans-serif">
        Frutas y verduras
      </text>
      <text x="140" y="210" textAnchor="middle" fill="#1B3A2B" fontSize="11" fontFamily="Inter, sans-serif">
        Cereales y tubérculos
      </text>
    </svg>
  );
}

/**
 * @param {{ color?: string, size?: number, className?: string }} props
 */
export default function BlobCharacter({ color = '#ff3e00', size = 100, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M20,50 Q20,20 50,20 Q80,20 80,50 Q80,80 50,80 Q20,80 20,50"
        fill={color}
        className="animate-pulse"
        style={{ animationDuration: '3s' }}
      />
      <circle cx="40" cy="45" r="3" fill="black" />
      <circle cx="60" cy="45" r="3" fill="black" />
      <path d="M45,60 Q50,65 55,60" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round" />
      <line x1="30" y1="80" x2="25" y2="95" stroke="black" strokeWidth="2" />
      <line x1="70" y1="80" x2="75" y2="95" stroke="black" strokeWidth="2" />
    </svg>
  );
}

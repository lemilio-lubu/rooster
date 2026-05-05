/**
 * @param {{ children: React.ReactNode, variant?: 'dark' | 'light' | 'orange', onClick?: () => void, className?: string, type?: string, disabled?: boolean }} props
 */
export default function PillButton({
  children,
  variant = 'dark',
  onClick,
  className = '',
  type = 'button',
  disabled = false
}) {
  const styles = {
    dark: 'bg-[#121212] text-white hover:bg-[#343433]',
    light: 'bg-[#f6f4ef] text-[#121212] hover:bg-[#f2f0ed]',
    orange: 'bg-[#ff3e00] text-white hover:bg-[#e63700]'
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${styles[variant]} px-[14px] py-3 rounded-[32px] font-medium text-[14px] transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      style={{ letterSpacing: '-0.18px' }}
    >
      {children}
    </button>
  );
}

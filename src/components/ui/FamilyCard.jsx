/**
 * @param {{ children: React.ReactNode, className?: string, variant?: 'white' | 'cream' }} props
 */
export default function FamilyCard({ children, className = '', variant = 'white' }) {
  const styles = {
    white: 'bg-white shadow-[inset_0_0_0_1px_#f2f0ed]',
    cream: 'bg-[#f8f7f4]'
  };
  return (
    <div className={`${styles[variant]} rounded-[10px] p-8 ${className}`}>
      {children}
    </div>
  );
}

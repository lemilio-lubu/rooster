import { CheckCircle2, X } from 'lucide-react';
import FamilyCard from './FamilyCard';

/**
 * @param {{ message: { text: string, type: 'success' | 'error' } | null, onDismiss: () => void }} props
 */
export default function Toast({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[400px] animate-in fade-in slide-in-from-bottom-4 duration-300">
      <FamilyCard className="flex items-center gap-4 py-4 pr-6">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
            message.type === 'success' ? 'bg-[#00ca48]' : 'bg-[#ff2b3a]'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="text-white w-6 h-6" />
          ) : (
            <X className="text-white w-6 h-6" />
          )}
        </div>
        <p className="flex-1 text-[#343433] font-medium text-[15px]">{message.text}</p>
        <button
          onClick={onDismiss}
          className="text-[#848281] hover:text-[#121212] p-1 flex-shrink-0"
          aria-label="Cerrar"
        >
          <X className="w-4 h-4" />
        </button>
      </FamilyCard>
    </div>
  );
}

import { Users, Clock, LayoutDashboard } from 'lucide-react';
import PillButton from '../ui/PillButton';

/**
 * @param {{ view: string, setView: (v: string) => void }} props
 */
export default function Navbar({ view, setView }) {
  return (
    <nav className="h-14 sm:h-16 border-b border-[#0000000a] bg-[#fbfaf9] flex items-center justify-between px-4 sm:px-8 sticky top-0 z-40">
      <button
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => setView('clock-in')}
        aria-label="Ir a inicio"
      >
        <div className="w-8 h-8 bg-[#ff3e00] rounded-lg flex items-center justify-center flex-shrink-0">
          <Users className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-[#343433] text-[15px] tracking-tight hidden sm:block">
          Family Personal
        </span>
      </button>

      <PillButton
        variant={view === 'admin' ? 'dark' : 'light'}
        onClick={() => setView(view === 'admin' ? 'clock-in' : 'admin')}
      >
        {view === 'admin' ? (
          <>
            <Clock className="w-4 h-4" />
            <span className="hidden sm:inline">Ir a Timbrar</span>
            <span className="sm:hidden">Timbrar</span>
          </>
        ) : (
          <>
            <LayoutDashboard className="w-4 h-4" />
            <span className="hidden sm:inline">Panel Administrador</span>
            <span className="sm:hidden">Admin</span>
          </>
        )}
      </PillButton>
    </nav>
  );
}

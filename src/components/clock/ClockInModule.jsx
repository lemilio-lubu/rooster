import { useState } from 'react';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import BlobCharacter from '../ui/BlobCharacter';
import FamilyCard from '../ui/FamilyCard';

/**
 * @param {{ addLog: (cedula: string, type: string) => void, setMessage: (m: any) => void }} props
 */
export default function ClockInModule({ addLog, setMessage }) {
  const [cedulaInput, setCedulaInput] = useState('');

  const handleAction = (type) => {
    if (!cedulaInput.trim()) return;
    addLog(cedulaInput.trim(), type);
    setCedulaInput('');
    setTimeout(() => setMessage(null), 4000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAction('entrada');
  };

  return (
    <div className="flex flex-col items-center px-2">
      <div className="relative mb-8 sm:mb-12 w-full max-w-[800px]">
        <BlobCharacter
          color="#0090ff"
          size={80}
          className="absolute -top-10 -left-4 sm:-top-16 sm:-left-20 rotate-[-12deg] opacity-80"
        />
        <BlobCharacter
          color="#ffbb26"
          size={80}
          className="absolute -bottom-4 -right-4 sm:-bottom-8 sm:-right-24 rotate-[8deg] opacity-80"
        />

        <h1
          className="text-[38px] sm:text-[56px] lg:text-[68px] font-medium text-[#343433] text-center leading-[1.09] relative z-10"
          style={{ letterSpacing: '-1.5px', fontFamily: 'Georgia, serif' }}
        >
          Tu jornada es una{' '}
          <span className="text-[#ff3e00]">aventura</span>
        </h1>
        <p
          className="text-[#474645] text-center text-[15px] sm:text-[17px] mt-4 sm:mt-6 max-w-[480px] mx-auto leading-[1.47] relative z-10"
          style={{ letterSpacing: '-0.22px' }}
        >
          Ingresa tu número de cédula para registrar tu entrada o salida.
        </p>
      </div>

      <FamilyCard className="w-full max-w-[500px] flex flex-col gap-5 sm:gap-6 p-6 sm:p-8">
        <div className="space-y-2">
          <label className="text-[11px] sm:text-[13px] font-medium text-[#848281] uppercase tracking-wider ml-1">
            Cédula del Funcionario
          </label>
          <input
            type="tel"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="Ej: 10293847"
            className="w-full bg-[#f8f7f4] border-none rounded-[10px] p-4 sm:p-5 text-[20px] sm:text-[23px] text-[#121212] focus:ring-2 focus:ring-[#ff3e00] transition-all outline-none text-center font-semibold tracking-widest placeholder:text-[#c6c6c6]"
            value={cedulaInput}
            onChange={(e) => setCedulaInput(e.target.value.replace(/\D/g, ''))}
            onKeyDown={handleKeyDown}
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <button
            onClick={() => handleAction('entrada')}
            className="group relative h-40 sm:h-48 bg-[#00ca48] rounded-[24px] overflow-hidden transition-all hover:brightness-105 active:scale-95"
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
              <ArrowUpRight className="w-10 h-10 sm:w-12 sm:h-12 mb-2" />
              <span className="font-bold text-[17px] sm:text-[19px]">Entrada</span>
            </div>
          </button>

          <button
            onClick={() => handleAction('salida')}
            className="group relative h-40 sm:h-48 bg-[#121212] rounded-[24px] overflow-hidden transition-all hover:bg-[#343433] active:scale-95"
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
              <ArrowDownLeft className="w-10 h-10 sm:w-12 sm:h-12 mb-2" />
              <span className="font-bold text-[17px] sm:text-[19px]">Salida</span>
            </div>
          </button>
        </div>
      </FamilyCard>
    </div>
  );
}

import { Users, BarChart3 } from 'lucide-react';
import FamilyCard from '../ui/FamilyCard';
import { formatDuration } from '../../utils/formatDuration';

/**
 * @param {{ employees: Array, selectedEmployeeId: string|null, setSelectedEmployeeId: Function, employeeAnalysis: object|null, processedLogs: Array }} props
 */
export default function AnalysisPanel({
  employees,
  selectedEmployeeId,
  setSelectedEmployeeId,
  employeeAnalysis,
  processedLogs
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
      <FamilyCard className="md:col-span-1 p-0 overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-[#f2f0ed]">
          <h3 className="font-semibold text-[15px] sm:text-[17px]">Seleccionar Personal</h3>
        </div>
        <div className="p-2 space-y-1 max-h-[400px] md:max-h-[600px] overflow-y-auto scrollbar-thin">
          {employees.length === 0 && (
            <p className="text-center text-[#848281] py-8 text-[14px]">Sin empleados registrados.</p>
          )}
          {employees.map(emp => (
            <button
              key={emp.id}
              onClick={() => setSelectedEmployeeId(emp.id)}
              className={`w-full text-left p-3 sm:p-4 rounded-lg transition-all flex items-center gap-3 ${
                selectedEmployeeId === emp.id ? 'bg-[#f6f4ef]' : 'hover:bg-[#fbfaf9]'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[11px] font-bold shadow-sm flex-shrink-0">
                {emp.name.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <p className="text-[13px] sm:text-[14px] font-medium text-[#343433] truncate">{emp.name}</p>
                <p className="text-[11px] text-[#848281] truncate">{emp.area} · {emp.role}</p>
              </div>
            </button>
          ))}
        </div>
      </FamilyCard>

      <div className="md:col-span-2">
        {selectedEmployeeId && employeeAnalysis ? (
          <div className="space-y-5 sm:space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <FamilyCard variant="cream" className="flex flex-col items-center text-center py-8 sm:py-10">
                <p className="text-[11px] sm:text-[13px] text-[#848281] uppercase font-semibold mb-1">Total Horas</p>
                <p className="text-[28px] sm:text-[36px] font-bold text-[#121212]">{employeeAnalysis.totalHours}</p>
              </FamilyCard>
              <FamilyCard variant="cream" className="flex flex-col items-center text-center py-8 sm:py-10">
                <p className="text-[11px] sm:text-[13px] text-[#848281] uppercase font-semibold mb-1">Promedio Diario</p>
                <p className="text-[28px] sm:text-[36px] font-bold text-[#121212]">{employeeAnalysis.avgPerDay}</p>
              </FamilyCard>
            </div>

            <FamilyCard>
              <h4 className="font-semibold text-[17px] sm:text-[19px] mb-5 sm:mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#ff3e00]" />
                Horas por Jornada
              </h4>
              <div className="space-y-3 sm:space-y-4">
                {processedLogs
                  .filter(l => l.employeeId === selectedEmployeeId && l.duration)
                  .slice(0, 10)
                  .map((l, i) => (
                    <div key={i} className="flex items-center gap-3 sm:gap-4">
                      <span className="text-[12px] sm:text-[13px] text-[#848281] w-20 sm:w-24 flex-shrink-0">
                        {new Date(l.timestamp).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                      </span>
                      <div className="flex-1 bg-[#f2f0ed] h-5 sm:h-6 rounded-full overflow-hidden">
                        <div
                          className="bg-[#0090ff] h-full transition-all"
                          style={{ width: `${Math.min(100, (l.duration / (1000 * 60 * 60 * 10)) * 100)}%` }}
                        />
                      </div>
                      <span className="text-[13px] sm:text-[14px] font-medium text-[#121212] w-14 sm:w-16 text-right flex-shrink-0">
                        {formatDuration(l.duration)}
                      </span>
                    </div>
                  ))}
                {processedLogs.filter(l => l.employeeId === selectedEmployeeId && l.duration).length === 0 && (
                  <p className="text-center text-[#848281] py-8 text-[14px]">
                    No hay jornadas completas registradas aún.
                  </p>
                )}
              </div>
            </FamilyCard>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-[#f2f0ed] rounded-[10px] p-8 sm:p-12 min-h-[300px] md:min-h-[400px]">
            <Users className="w-10 h-10 sm:w-12 sm:h-12 text-[#c6c6c6] mb-4" />
            <p className="text-[#848281] text-center text-[14px]">
              Selecciona a un miembro del equipo para ver su rendimiento detallado.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

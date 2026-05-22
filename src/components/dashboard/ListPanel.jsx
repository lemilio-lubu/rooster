import { Search, Download } from 'lucide-react';
import FamilyCard from '../ui/FamilyCard';
import { formatDuration } from '../../utils/formatDuration';
import { exportLogsToExcel } from '../../utils/exportToExcel';

/**
 * @param {{ activeTab: string, searchTerm: string, setSearchTerm: Function, processedLogs: Array, employees: Array, setEmployees: Function, setSelectedEmployeeId: Function, setActiveTab: Function }} props
 */
export default function ListPanel({
  activeTab,
  searchTerm,
  setSearchTerm,
  processedLogs,
  employees,
  setEmployees,
  setSelectedEmployeeId,
  setActiveTab
}) {
  const isLogs = activeTab === 'logs';
  const term = searchTerm.toLowerCase();

  const filteredLogs = processedLogs.filter(
    l => l.employeeName.toLowerCase().includes(term) || l.cedula.includes(searchTerm)
  );

  const filteredEmployees = employees.filter(
    e => e.name.toLowerCase().includes(term) || e.cedula.includes(searchTerm)
  );

  return (
    <FamilyCard className="p-0 overflow-hidden">
      <div className="p-5 sm:p-8 border-b border-[#f2f0ed] flex flex-col sm:flex-row sm:items-center justify-between bg-white gap-3 sm:gap-4">
        <h3 className="font-semibold text-[18px] sm:text-[23px] text-[#343433] tracking-tight">
          {isLogs ? 'Registros de Actividad' : 'Gestión de Equipo'}
        </h3>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c6c6c6]" />
            <input
              type="text"
              placeholder="Buscar..."
              className="w-full bg-[#f8f7f4] border-none rounded-full py-2 pl-10 pr-4 text-[14px] outline-none focus:ring-1 focus:ring-[#ff3e00]"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          {isLogs && (
            <button
              id="export-logs-excel"
              onClick={() => exportLogsToExcel(filteredLogs)}
              disabled={filteredLogs.length === 0}
              title="Descargar registros en Excel"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#00ca48] text-white text-[13px] font-semibold hover:bg-[#00b340] active:scale-95 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Exportar</span>
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[540px]">
          <thead>
            <tr className="bg-[#fbfaf9] border-b border-[#f2f0ed]">
              <th className="px-5 sm:px-8 py-4 text-[10px] sm:text-[11px] font-bold text-[#848281] uppercase tracking-widest">
                {isLogs ? 'Empleado' : 'Nombre'}
              </th>
              <th className="px-5 sm:px-8 py-4 text-[10px] sm:text-[11px] font-bold text-[#848281] uppercase tracking-widest">
                {isLogs ? 'Evento' : 'Cédula'}
              </th>
              <th className="px-5 sm:px-8 py-4 text-[10px] sm:text-[11px] font-bold text-[#848281] uppercase tracking-widest">
                {isLogs ? 'Fecha y Hora' : 'Sede / Área'}
              </th>
              <th className="px-5 sm:px-8 py-4 text-[10px] sm:text-[11px] font-bold text-[#848281] uppercase tracking-widest text-right">
                {isLogs ? 'Duración' : 'Acciones'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f2f0ed]">
            {isLogs ? (
              filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-8 py-10 text-center text-[#848281] text-[14px]">
                    Sin registros todavía.
                  </td>
                </tr>
              ) : (
                filteredLogs.map(log => (
                  <tr key={log.id} className="hover:bg-[#fbfaf9] transition-colors">
                    <td className="px-5 sm:px-8 py-4 sm:py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#f2f0ed] flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                          {log.employeeName.charAt(0)}
                        </div>
                        <span className="font-medium text-[#343433] text-[14px]">{log.employeeName}</span>
                      </div>
                    </td>
                    <td className="px-5 sm:px-8 py-4 sm:py-5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold ${
                          log.type === 'entrada'
                            ? 'bg-[#00ca4815] text-[#00ca48]'
                            : 'bg-[#12121210] text-[#121212]'
                        }`}
                      >
                        {log.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-5 sm:px-8 py-4 sm:py-5 text-[#848281] text-[13px] sm:text-[14px]">
                      {new Date(log.timestamp).toLocaleString('es-ES', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td className="px-5 sm:px-8 py-4 sm:py-5 text-right font-semibold text-[#121212]">
                      {log.duration ? (
                        <span className="text-[#0090ff]">{formatDuration(log.duration)}</span>
                      ) : log.type === 'entrada' ? (
                        <span className="text-[#c6c6c6] text-[12px] italic">En curso...</span>
                      ) : '--'}
                    </td>
                  </tr>
                ))
              )
            ) : (
              filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-8 py-10 text-center text-[#848281] text-[14px]">
                    Sin empleados registrados.
                  </td>
                </tr>
              ) : (
                filteredEmployees.map(emp => (
                  <tr key={emp.id} className="hover:bg-[#fbfaf9] transition-colors">
                    <td className="px-5 sm:px-8 py-4 sm:py-5">
                      <p className="font-medium text-[#343433] text-[14px]">{emp.name}</p>
                      <p className="text-[12px] text-[#848281]">{emp.role}</p>
                    </td>
                    <td className="px-5 sm:px-8 py-4 sm:py-5 text-[#474645] font-mono text-[13px] sm:text-[14px]">
                      {emp.cedula}
                    </td>
                    <td className="px-5 sm:px-8 py-4 sm:py-5">
                      <p className="text-[#343433] text-[13px] sm:text-[14px]">{emp.sede}</p>
                      <p className="text-[12px] text-[#848281]">{emp.area}</p>
                    </td>
                    <td className="px-5 sm:px-8 py-4 sm:py-5 text-right space-x-3">
                      <button
                        onClick={() => { setSelectedEmployeeId(emp.id); setActiveTab('analysis'); }}
                        className="text-[13px] font-medium text-[#0090ff] hover:underline"
                      >
                        Análisis
                      </button>
                      <button
                        onClick={() => setEmployees(prev => prev.filter(e => e.id !== emp.id))}
                        className="text-[13px] font-medium text-[#ff2b3a] hover:underline"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )
            )}
          </tbody>
        </table>
      </div>
    </FamilyCard>
  );
}

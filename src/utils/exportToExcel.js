import * as XLSX from 'xlsx';
import { formatDuration } from './formatDuration';

/**
 * Exports a list of processed activity logs to an .xlsx file.
 * @param {Array} logs - Processed log entries from processLogs()
 * @param {string} [filename] - Optional output filename (without extension)
 */
export function exportLogsToExcel(logs, filename = 'registros-actividad') {
  const rows = logs.map(log => ({
    Empleado: log.employeeName,
    Cédula: log.cedula,
    Evento: log.type.charAt(0).toUpperCase() + log.type.slice(1),
    'Fecha y Hora': new Date(log.timestamp).toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
    Duración: log.duration ? formatDuration(log.duration) : (log.type === 'entrada' ? 'En curso' : '--'),
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);

  // Column widths for readability
  worksheet['!cols'] = [
    { wch: 28 }, // Empleado
    { wch: 16 }, // Cédula
    { wch: 12 }, // Evento
    { wch: 20 }, // Fecha y Hora
    { wch: 14 }, // Duración
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Registros');

  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

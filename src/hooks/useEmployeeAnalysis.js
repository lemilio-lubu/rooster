import { useMemo } from 'react';
import { formatDuration } from '../utils/formatDuration';

/**
 * @param {string|null} selectedEmployeeId
 * @param {Array} processedLogs
 * @returns {{ totalHours: string, avgPerDay: string, daysWorked: number } | null}
 */
export function useEmployeeAnalysis(selectedEmployeeId, processedLogs) {
  return useMemo(() => {
    if (!selectedEmployeeId) return null;

    const empLogs = processedLogs.filter(l => l.employeeId === selectedEmployeeId);
    const totalMs = empLogs.reduce((acc, log) => acc + (log.duration || 0), 0);
    const daysWorked = new Set(empLogs.map(l => new Date(l.timestamp).toLocaleDateString())).size;

    return {
      totalHours: formatDuration(totalMs),
      avgPerDay: formatDuration(daysWorked > 0 ? totalMs / daysWorked : 0),
      daysWorked
    };
  }, [selectedEmployeeId, processedLogs]);
}

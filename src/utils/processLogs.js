/**
 * Pairs entrada/salida logs and computes session durations.
 * Returns logs in reverse chronological order with duration attached to salida entries.
 * @param {Array} logs
 * @returns {Array}
 */
export function processLogs(logs) {
  const sorted = [...logs].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  const results = [];
  const openSessions = {};

  sorted.forEach(log => {
    const dateKey = new Date(log.timestamp).toLocaleDateString();
    if (log.type === 'entrada') {
      openSessions[log.employeeId] = log;
      results.push({ ...log, duration: null });
    } else {
      const lastIn = openSessions[log.employeeId];
      let duration = null;
      if (lastIn && new Date(lastIn.timestamp).toLocaleDateString() === dateKey) {
        duration = new Date(log.timestamp) - new Date(lastIn.timestamp);
        delete openSessions[log.employeeId];
      }
      results.push({ ...log, duration });
    }
  });

  return results.reverse();
}

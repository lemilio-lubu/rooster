import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { DEFAULT_EMPLOYEES, DEFAULT_SEDES, DEFAULT_AREAS, DEFAULT_ADMINS } from './utils/constants';
import Navbar from './components/layout/Navbar';
import ClockInModule from './components/clock/ClockInModule';
import AdminDashboard from './components/dashboard/AdminDashboard';
import Toast from './components/ui/Toast';

export default function App() {
  const [view, setView] = useState('clock-in');
  const [message, setMessage] = useState(null);

  const [employees, setEmployees] = useLocalStorage('family_employees', DEFAULT_EMPLOYEES);
  const [logs, setLogs] = useLocalStorage('family_logs', []);
  const [sedes, setSedes] = useLocalStorage('family_sedes', DEFAULT_SEDES);
  const [areas, setAreas] = useLocalStorage('family_areas', DEFAULT_AREAS);
  const [admins, setAdmins] = useLocalStorage('family_admins', DEFAULT_ADMINS);

  const addLog = (cedula, type) => {
    const employee = employees.find(e => e.cedula === cedula);
    if (!employee) {
      setMessage({ text: 'Cédula no encontrada. Contacta al administrador.', type: 'error' });
      return;
    }
    const newLog = {
      id: Date.now().toString(),
      employeeId: employee.id,
      employeeName: employee.name,
      cedula: employee.cedula,
      type,
      timestamp: new Date().toISOString()
    };
    setLogs(prev => [newLog, ...prev]);
    setMessage({
      text: `${type === 'entrada' ? '¡Bienvenido/a' : '¡Hasta luego'}, ${employee.name.split(' ')[0]}!`,
      type: 'success'
    });
  };

  return (
    <div className="min-h-screen bg-[#fbfaf9] text-[#474645] selection:bg-[#ff3e00]/20 overflow-x-hidden">
      <Navbar view={view} setView={setView} />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-16">
        {view === 'clock-in' ? (
          <ClockInModule addLog={addLog} setMessage={setMessage} />
        ) : (
          <AdminDashboard
            employees={employees}
            setEmployees={setEmployees}
            logs={logs}
            sedes={sedes}
            setSedes={setSedes}
            areas={areas}
            setAreas={setAreas}
            admins={admins}
            setAdmins={setAdmins}
          />
        )}
      </main>

      <Toast message={message} onDismiss={() => setMessage(null)} />
    </div>
  );
}

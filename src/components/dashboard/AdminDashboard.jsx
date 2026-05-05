import { useState, useMemo } from 'react';
import { Clock, Users, BarChart3, Settings2, UserPlus } from 'lucide-react';
import { processLogs } from '../../utils/processLogs';
import { useEmployeeAnalysis } from '../../hooks/useEmployeeAnalysis';
import { ROLES } from '../../utils/constants';
import PillButton from '../ui/PillButton';
import AddEmployeeModal from './AddEmployeeModal';
import SettingsPanel from './SettingsPanel';
import AnalysisPanel from './AnalysisPanel';
import ListPanel from './ListPanel';

const TABS = [
  { id: 'logs', label: 'Registros', icon: Clock },
  { id: 'employees', label: 'Equipo', icon: Users },
  { id: 'analysis', label: 'Análisis', icon: BarChart3 },
  { id: 'settings', label: 'Gestión', icon: Settings2 }
];

/**
 * @param {{ employees: Array, setEmployees: Function, logs: Array, sedes: string[], setSedes: Function, areas: string[], setAreas: Function, admins: Array, setAdmins: Function }} props
 */
export default function AdminDashboard({
  employees,
  setEmployees,
  logs,
  sedes,
  setSedes,
  areas,
  setAreas,
  admins,
  setAdmins
}) {
  const [activeTab, setActiveTab] = useState('logs');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);

  const processedLogs = useMemo(() => processLogs(logs), [logs]);
  const employeeAnalysis = useEmployeeAnalysis(selectedEmployeeId, processedLogs);

  const handleAddEmployee = (newEmp) => {
    setEmployees(prev => [...prev, newEmp]);
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
        <div className="flex-1">
          <h2
            className="text-[32px] sm:text-[44px] font-semibold text-[#121212] leading-[1.09]"
            style={{ letterSpacing: '-1.14px' }}
          >
            Panel de <span className="text-[#ff3e00]">Control</span>
          </h2>
          <div className="flex gap-1 sm:gap-4 mt-3 flex-wrap">
            {TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 sm:gap-2 py-2 px-1 text-[13px] sm:text-[14px] font-medium transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? 'text-[#ff3e00] border-[#ff3e00]'
                      : 'text-[#848281] border-transparent hover:text-[#474645]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <PillButton onClick={() => setShowAddModal(true)} variant="dark" className="self-start sm:self-auto">
          <UserPlus className="w-4 h-4" />
          <span className="hidden sm:inline">Nuevo Empleado</span>
          <span className="sm:hidden">Nuevo</span>
        </PillButton>
      </div>

      <div>
        {activeTab === 'settings' && (
          <SettingsPanel
            sedes={sedes} setSedes={setSedes}
            areas={areas} setAreas={setAreas}
            admins={admins} setAdmins={setAdmins}
          />
        )}
        {activeTab === 'analysis' && (
          <AnalysisPanel
            employees={employees}
            selectedEmployeeId={selectedEmployeeId}
            setSelectedEmployeeId={setSelectedEmployeeId}
            employeeAnalysis={employeeAnalysis}
            processedLogs={processedLogs}
          />
        )}
        {(activeTab === 'logs' || activeTab === 'employees') && (
          <ListPanel
            activeTab={activeTab}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            processedLogs={processedLogs}
            employees={employees}
            setEmployees={setEmployees}
            setSelectedEmployeeId={setSelectedEmployeeId}
            setActiveTab={setActiveTab}
          />
        )}
      </div>

      {showAddModal && (
        <AddEmployeeModal
          sedes={sedes}
          areas={areas}
          roles={ROLES}
          onAdd={handleAddEmployee}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}

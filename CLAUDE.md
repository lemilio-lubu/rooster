Quiero que refactorices esta aplicación React en una estructura profesional separando HTML/JSX, CSS y lógica JavaScript en múltiples archivos y componentes reutilizables.

NO quiero todo en un solo archivo App.jsx gigante.

## Stack obligatorio

* React con JavaScript (NO TypeScript)
* Tailwind CSS
* Lucide React
* LocalStorage API
* Vite como bundler
* Compatible para despliegue en Vercel
* PWA (Progressive Web App)

---

## Objetivo

Convertir este código monolítico en una arquitectura limpia, escalable y mantenible siguiendo buenas prácticas de React.

---

## Requerimientos IMPORTANTES

### Responsive Design

La aplicación DEBE ser totalmente responsive:

* Mobile First
* Optimizada para teléfonos, tablets y desktop
* Sidebar adaptable
* Tablas responsivas
* Modales responsive
* Inputs táctiles grandes
* Botones cómodos para móvil
* Correcto manejo de overflow horizontal
* Navbar responsive
* Grid responsive usando Tailwind

Quiero experiencia tipo app móvil moderna.

---

### PWA (MUY IMPORTANTE)

La aplicación debe funcionar como Progressive Web App.

Necesito que:

* Se pueda instalar desde el navegador del teléfono
* Funcione como aplicación descargable
* Tenga manifest.json
* Service Worker configurado
* Íconos para Android/iPhone
* Splash screen
* Soporte offline básico usando cache
* Instalación “Agregar a pantalla de inicio”
* Compatible con Chrome Android y Safari iPhone

Usa:

vite-plugin-pwa

Configura correctamente:

* manifest
* theme_color
* background_color
* display: standalone
* start_url
* icons

Debe quedar lista para instalar en celular después del deploy en Vercel.

---

## Estructura esperada

Quiero una estructura similar a esta:

src/
│
├── components/
│   ├── ui/
│   │   ├── PillButton.jsx
│   │   ├── FamilyCard.jsx
│   │   └── BlobCharacter.jsx
│   │
│   ├── layout/
│   │   └── Navbar.jsx
│   │
│   ├── clock/
│   │   └── ClockInModule.jsx
│   │
│   ├── dashboard/
│   │   ├── AdminDashboard.jsx
│   │   ├── AnalysisPanel.jsx
│   │   ├── SettingsPanel.jsx
│   │   ├── ListPanel.jsx
│   │   └── AddEmployeeModal.jsx
│
├── hooks/
│   ├── useLocalStorage.js
│   └── useEmployeeAnalysis.js
│
├── utils/
│   ├── formatDuration.js
│   ├── processLogs.js
│   └── constants.js
│
├── styles/
│   └── globals.css
│
├── data/
│   └── seed.js
│
├── pwa/
│   ├── manifest.js
│   └── icons/
│
├── App.jsx
├── main.jsx
└── index.css

---

## Requerimientos técnicos

### 1. Separación de responsabilidades

* Los componentes UI deben ser reutilizables.
* La lógica de negocio NO debe estar dentro del JSX.
* Mover cálculos complejos a hooks o utils.
* Evitar componentes de más de 250 líneas.

---

### 2. Persistencia

Mantener LocalStorage para:

* empleados
* logs
* sedes
* áreas
* administradores

Crear un hook reusable:

useLocalStorage(key, initialValue)

---

### 3. Diseño

Mantener exactamente el mismo diseño visual y UX.

Conservar:

* Family Design System
* Blob SVG animations
* Tailwind classes
* tracking manual
* botones pill
* cards rounded
* diseño fintech minimalista

---

### 4. CSS

NO usar CSS inline innecesario.

Separar estilos globales en:

src/styles/globals.css

Mantener Tailwind como sistema principal.

---

### 5. Mejoras esperadas

Implementar:

* Clean Architecture básica
* separación por dominios
* constantes reutilizables
* manejo limpio de estados
* componentes desacoplados
* props tipadas mediante JSDoc
* código fácil de escalar

---

### 6. Modal

Extraer el modal de creación de empleado a:

components/dashboard/AddEmployeeModal.jsx

---

### 7. PWA + Deploy

Debe quedar listo para:

npm install
npm run dev
npm run build

y deploy automático en Vercel.

Además:

* La PWA debe instalarse correctamente en móvil
* Debe aparecer el botón “Instalar App”
* Debe funcionar offline parcialmente
* Debe tener íconos reales generados
* Debe abrir sin barra del navegador (standalone)

---

## Quiero que generes también:

1. package.json correcto
2. vite.config.js
3. configuración Tailwind
4. configuración PWA completa
5. manifest.json
6. service worker
7. estructura completa de carpetas
8. imports corregidos
9. código funcional sin errores
10. instrucciones para deploy en Vercel
11. instrucciones para instalar la PWA en Android/iPhone

---

## IMPORTANTE

* NO simplifiques la UI.
* NO elimines funcionalidades.
* NO combines todo en un solo archivo.
* Mantén el diseño original.
* Usa buenas prácticas reales de React.
* Todo debe ser responsive.
* La PWA debe funcionar correctamente en móvil.

Aquí está el código base que debes refactorizar:
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  Clock, 
  Plus, 
  CheckCircle2, 
  LayoutDashboard,
  Search,
  UserPlus,
  ArrowUpRight,
  ArrowDownLeft,
  X,
  BarChart3,
  Calendar,
  Timer,
  Settings2,
  Building2,
  Briefcase,
  ShieldCheck,
  Trash2,
  UserCog
} from 'lucide-react';

// --- Assets & Icons ---

const BlobCharacter = ({ color = "#ff3e00", size = 100, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
    <path 
      d="M20,50 Q20,20 50,20 Q80,20 80,50 Q80,80 50,80 Q20,80 20,50" 
      fill={color} 
      className="animate-pulse"
      style={{ animationDuration: '3s' }}
    />
    <circle cx="40" cy="45" r="3" fill="black" />
    <circle cx="60" cy="45" r="3" fill="black" />
    <path d="M45,60 Q50,65 55,60" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round" />
    <line x1="30" y1="80" x2="25" y2="95" stroke="black" strokeWidth="2" />
    <line x1="70" y1="80" x2="75" y2="95" stroke="black" strokeWidth="2" />
  </svg>
);

// --- Styled Components ---

const FamilyCard = ({ children, className = "", variant = "white" }) => {
  const styles = {
    white: "bg-white shadow-[inset_0_0_0_1px_#f2f0ed]",
    cream: "bg-[#f8f7f4]"
  };
  return (
    <div className={`${styles[variant]} rounded-[10px] p-8 ${className}`}>
      {children}
    </div>
  );
};

const PillButton = ({ children, variant = "dark", onClick, className = "", type="button" }) => {
  const styles = {
    dark: "bg-[#121212] text-white hover:bg-[#343433]",
    light: "bg-[#f6f4ef] text-[#121212] hover:bg-[#f2f0ed]",
    orange: "bg-[#ff3e00] text-white hover:bg-[#e63700]"
  };
  return (
    <button 
      type={type}
      onClick={onClick}
      className={`${styles[variant]} px-[14px] py-3 rounded-[32px] font-medium text-[14px] transition-all active:scale-95 flex items-center justify-center gap-2 ${className}`}
      style={{ letterSpacing: '-0.18px' }}
    >
      {children}
    </button>
  );
};

// --- Main Application ---

export default function App() {
  const [view, setView] = useState('clock-in'); 
  const [employees, setEmployees] = useState([
    { id: '1', cedula: '12345678', name: 'Ana Arango', role: 'Administrador', area: 'Gerencia', sede: 'Sede Principal' },
    { id: '2', cedula: '87654321', name: 'Beto Benitez', role: 'Trabajador', area: 'Desarrollo', sede: 'Sede Norte' }
  ]);
  const [logs, setLogs] = useState([]);
  const [message, setMessage] = useState(null);

  // Configuration State
  const [sedes, setSedes] = useState(['Sede Principal', 'Sede Norte', 'Sede Sur']);
  const [areas, setAreas] = useState(['Gerencia', 'Desarrollo', 'Diseño', 'Soporte']);
  const [admins, setAdmins] = useState([{ id: '1', name: 'Admin Master', user: 'admin_1' }]);
  const roles = ['Administrador', 'Pasante', 'Trabajador'];

  // Persistence
  useEffect(() => {
    const savedEmployees = localStorage.getItem('family_employees');
    const savedLogs = localStorage.getItem('family_logs');
    const savedSedes = localStorage.getItem('family_sedes');
    const savedAreas = localStorage.getItem('family_areas');
    const savedAdmins = localStorage.getItem('family_admins');

    if (savedEmployees) setEmployees(JSON.parse(savedEmployees));
    if (savedLogs) setLogs(JSON.parse(savedLogs));
    if (savedSedes) setSedes(JSON.parse(savedSedes));
    if (savedAreas) setAreas(JSON.parse(savedAreas));
    if (savedAdmins) setAdmins(JSON.parse(savedAdmins));
  }, []);

  useEffect(() => {
    localStorage.setItem('family_employees', JSON.stringify(employees));
    localStorage.setItem('family_logs', JSON.stringify(logs));
    localStorage.setItem('family_sedes', JSON.stringify(sedes));
    localStorage.setItem('family_areas', JSON.stringify(areas));
    localStorage.setItem('family_admins', JSON.stringify(admins));
  }, [employees, logs, sedes, areas, admins]);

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

    setLogs([newLog, ...logs]);
    setMessage({ 
      text: `${type === 'entrada' ? '¡Bienvenido/a' : '¡Hasta luego'}, ${employee.name.split(' ')}!`, 
      type: 'success' 
    });
  };

  return (
    <div className="min-h-screen bg-[#fbfaf9] text-[#474645] font-['Inter'] selection:bg-[#ff3e00]/20 overflow-x-hidden">
      <nav className="h-16 border-b border-[#0000000a] bg-[#fbfaf9] flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('clock-in')}>
          <div className="w-8 h-8 bg-[#ff3e00] rounded-lg flex items-center justify-center">
            <Users className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-[#343433] text-[15px] tracking-tight">Family Personal</span>
        </div>

        <div className="flex items-center gap-4">
          <PillButton 
            variant={view === 'admin' ? 'dark' : 'light'} 
            onClick={() => setView(view === 'admin' ? 'clock-in' : 'admin')}
          >
            {view === 'admin' ? <Clock className="w-4 h-4" /> : <LayoutDashboard className="w-4 h-4" />}
            {view === 'admin' ? 'Ir a Timbrar' : 'Panel Administrador'}
          </PillButton>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-8 py-16">
        {view === 'clock-in' ? (
          <ClockInModule addLog={addLog} message={message} setMessage={setMessage} />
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
            roles={roles}
          />
        )}
      </main>

      {message && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z- animate-in fade-in slide-in-from-bottom-4 duration-300">
          <FamilyCard className="flex items-center gap-4 py-4 pr-6 min-w-[320px]">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${message.type === 'success' ? 'bg-[#00ca48]' : 'bg-[#ff2b3a]'}`}>
              {message.type === 'success' ? <CheckCircle2 className="text-white w-6 h-6" /> : <X className="text-white w-6 h-6" />}
            </div>
            <div className="flex-1">
              <p className="text-[#343433] font-medium text-[15px]">{message.text}</p>
            </div>
            <button onClick={() => setMessage(null)} className="text-[#848281] hover:text-[#121212]">
              <X className="w-4 h-4" />
            </button>
          </FamilyCard>
        </div>
      )}
    </div>
  );
}

// --- Clock-in Module ---

function ClockInModule({ addLog, message, setMessage }) {
  const [cedulaInput, setCedulaInput] = useState('');

  const handleAction = (type) => {
    if (!cedulaInput) return;
    addLog(cedulaInput, type);
    setCedulaInput('');
    setTimeout(() => setMessage(null), 4000);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative mb-12">
        <BlobCharacter color="#0090ff" className="absolute -top-16 -left-20 rotate-[-12deg]" />
        <BlobCharacter color="#ffbb26" className="absolute -bottom-8 -right-24 rotate-[8deg]" />
        
        <h1 className="text-[68px] font-medium text-[#343433] text-center leading-[1.09] max-w-[800px]" style={{ letterSpacing: '-2.11px', fontFamily: 'serif' }}>
          Tu jornada es una <span className="text-[#ff3e00]">aventura</span>
        </h1>
        <p className="text-[#474645] text-center text-[17px] mt-6 max-w-[480px] mx-auto leading-[1.47]" style={{ letterSpacing: '-0.22px' }}>
          Ingresa tu número de cédula para registrar tu entrada o salida.
        </p>
      </div>

      <FamilyCard className="w-full max-w-[500px] mt-8 flex flex-col gap-6">
        <div className="space-y-2">
          <label className="text-[13px] font-medium text-[#848281] uppercase tracking-wider ml-1">Cédula del Funcionario</label>
          <input 
            type="text" 
            placeholder="Ej: 10293847" 
            className="w-full bg-[#f8f7f4] border-none rounded-[10px] p-5 text-[23px] text-[#121212] focus:ring-2 focus:ring-[#ff3e00] transition-all outline-none text-center font-semibold tracking-widest placeholder:text-[#c6c6c6]"
            value={cedulaInput}
            onChange={(e) => setCedulaInput(e.target.value.replace(/\D/g, ''))}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => handleAction('entrada')}
            className="group relative h-48 bg-[#00ca48] rounded-[24px] overflow-hidden transition-all hover:brightness-105 active:scale-95"
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
              <ArrowUpRight className="w-12 h-12 mb-2" />
              <span className="font-bold text-[19px]">Entrada</span>
            </div>
          </button>

          <button 
             onClick={() => handleAction('salida')}
             className="group relative h-48 bg-[#121212] rounded-[24px] overflow-hidden transition-all hover:bg-[#343433] active:scale-95"
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
              <ArrowDownLeft className="w-12 h-12 mb-2" />
              <span className="font-bold text-[19px]">Salida</span>
            </div>
          </button>
        </div>
      </FamilyCard>
    </div>
  );
}

// --- Admin Dashboard ---

function AdminDashboard({ employees, setEmployees, logs, sedes, setSedes, areas, setAreas, admins, setAdmins, roles }) {
  const [activeTab, setActiveTab] = useState('logs'); 
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);

  // Helper: Format duration
  const formatDuration = (ms) => {
    if (ms <= 0) return "--";
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  const processedLogs = useMemo(() => {
    const sortedLogs = [...logs].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    const results = [];
    const openSessions = {};

    sortedLogs.forEach(log => {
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
  }, [logs]);

  const employeeAnalysis = useMemo(() => {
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

  return (
    <div className="space-y-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-[44px] font-semibold text-[#121212] leading-[1.09]" style={{ letterSpacing: '-1.14px' }}>
            Panel de <span className="text-[#ff3e00]">Control</span>
          </h2>
          <div className="flex gap-4 mt-3 flex-wrap">
            {[
              { id: 'logs', label: 'Registros', icon: <Clock className="w-4 h-4" /> },
              { id: 'employees', label: 'Equipo', icon: <Users className="w-4 h-4" /> },
              { id: 'analysis', label: 'Análisis', icon: <BarChart3 className="w-4 h-4" /> },
              { id: 'settings', label: 'Gestión', icon: <Settings2 className="w-4 h-4" /> }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-2 text-[14px] font-medium transition-colors ${activeTab === tab.id ? 'text-[#ff3e00] border-b-2 border-[#ff3e00]' : 'text-[#848281] hover:text-[#474645]'}`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-3">
          <PillButton onClick={() => setShowAddModal(true)} variant="dark">
            <UserPlus className="w-4 h-4" />
            Nuevo Empleado
          </PillButton>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="space-y-6">
        {activeTab === 'settings' ? (
          <SettingsPanel 
            sedes={sedes} setSedes={setSedes} 
            areas={areas} setAreas={setAreas} 
            admins={admins} setAdmins={setAdmins} 
          />
        ) : activeTab === 'analysis' ? (
          <AnalysisPanel 
            employees={employees} 
            selectedEmployeeId={selectedEmployeeId} 
            setSelectedEmployeeId={setSelectedEmployeeId}
            employeeAnalysis={employeeAnalysis}
            processedLogs={processedLogs}
            formatDuration={formatDuration}
          />
        ) : (
          <ListPanel 
            activeTab={activeTab}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            processedLogs={processedLogs}
            employees={employees}
            setEmployees={setEmployees}
            formatDuration={formatDuration}
            setSelectedEmployeeId={setSelectedEmployeeId}
            setActiveTab={setActiveTab}
          />
        )}
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z- flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-[#343433]/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <FamilyCard className="w-full max-w-[480px] relative z-10 p-10 animate-in zoom-in-95 duration-200">
            <h4 className="text-[23px] font-semibold text-[#121212] mb-6">Nuevo Empleado</h4>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const newEmp = {
                id: Date.now().toString(),
                name: formData.get('name'),
                cedula: formData.get('cedula'),
                role: formData.get('role'),
                area: formData.get('area'),
                sede: formData.get('sede')
              };
              setEmployees([...employees, newEmp]);
              setShowAddModal(false);
            }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 col-span-2">
                  <label className="text-[11px] font-bold text-[#848281] uppercase">Nombre Completo</label>
                  <input name="name" required className="w-full bg-[#f8f7f4] rounded-[8px] p-3 outline-none" />
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-[11px] font-bold text-[#848281] uppercase">Cédula</label>
                  <input name="cedula" required className="w-full bg-[#f8f7f4] rounded-[8px] p-3 outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-[#848281] uppercase">Sede</label>
                  <select name="sede" className="w-full bg-[#f8f7f4] rounded-[8px] p-3 outline-none">
                    {sedes.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-[#848281] uppercase">Área</label>
                  <select name="area" className="w-full bg-[#f8f7f4] rounded-[8px] p-3 outline-none">
                    {areas.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-[11px] font-bold text-[#848281] uppercase">Rol</label>
                  <select name="role" className="w-full bg-[#f8f7f4] rounded-[8px] p-3 outline-none">
                    {roles.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <PillButton type="submit" className="flex-1" variant="orange">Registrar</PillButton>
                <PillButton type="button" variant="light" className="flex-1" onClick={() => setShowAddModal(false)}>Cerrar</PillButton>
              </div>
            </form>
          </FamilyCard>
        </div>
      )}
    </div>
  );
}

// --- Sub-Panels ---

function SettingsPanel({ sedes, setSedes, areas, setAreas, admins, setAdmins }) {
  const [newSede, setNewSede] = useState('');
  const [newArea, setNewArea] = useState('');
  const [newAdmin, setNewAdmin] = useState({ name: '', user: '' });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Sedes Management */}
      <FamilyCard className="space-y-6">
        <div className="flex items-center gap-2 mb-2">
          <Building2 className="w-5 h-5 text-[#ff3e00]" />
          <h3 className="font-semibold text-[19px]">Gestión de Sedes</h3>
        </div>
        <div className="flex gap-2">
          <input 
            placeholder="Nombre de sede..."
            className="flex-1 bg-[#f8f7f4] rounded-full px-4 py-2 text-[14px] outline-none"
            value={newSede}
            onChange={e => setNewSede(e.target.value)}
          />
          <PillButton onClick={() => { if(newSede) {setSedes([...sedes, newSede]); setNewSede('');} }}>Añadir</PillButton>
        </div>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {sedes.map((s, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-[#fbfaf9] rounded-lg group">
              <span className="text-[14px] font-medium">{s}</span>
              <button onClick={() => setSedes(sedes.filter((_, idx) => idx !== i))} className="text-[#848281] hover:text-[#ff2b3a]">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </FamilyCard>

      {/* Areas Management */}
      <FamilyCard className="space-y-6">
        <div className="flex items-center gap-2 mb-2">
          <Briefcase className="w-5 h-5 text-[#0090ff]" />
          <h3 className="font-semibold text-[19px]">Gestión de Áreas</h3>
        </div>
        <div className="flex gap-2">
          <input 
            placeholder="Nombre del área..."
            className="flex-1 bg-[#f8f7f4] rounded-full px-4 py-2 text-[14px] outline-none"
            value={newArea}
            onChange={e => setNewArea(e.target.value)}
          />
          <PillButton onClick={() => { if(newArea) {setAreas([...areas, newArea]); setNewArea('');} }}>Añadir</PillButton>
        </div>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {areas.map((a, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-[#fbfaf9] rounded-lg group">
              <span className="text-[14px] font-medium">{a}</span>
              <button onClick={() => setAreas(areas.filter((_, idx) => idx !== i))} className="text-[#848281] hover:text-[#ff2b3a]">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </FamilyCard>

      {/* Admin Users Management */}
      <FamilyCard className="md:col-span-2 space-y-6">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="w-5 h-5 text-[#00ca48]" />
          <h3 className="font-semibold text-[19px]">Gestor de Usuarios (Admins)</h3>
        </div>
        <div className="flex flex-col md:flex-row gap-4 bg-[#f8f7f4] p-6 rounded-[12px]">
          <div className="flex-1 space-y-1">
            <label className="text-[11px] font-bold text-[#848281] uppercase">Nombre completo</label>
            <input 
              className="w-full bg-white rounded-lg p-2 outline-none"
              value={newAdmin.name}
              onChange={e => setNewAdmin({...newAdmin, name: e.target.value})}
            />
          </div>
          <div className="flex-1 space-y-1">
            <label className="text-[11px] font-bold text-[#848281] uppercase">Usuario / ID</label>
            <input 
              className="w-full bg-white rounded-lg p-2 outline-none"
              value={newAdmin.user}
              onChange={e => setNewAdmin({...newAdmin, user: e.target.value})}
            />
          </div>
          <div className="flex items-end">
            <PillButton variant="orange" onClick={() => { 
              if(newAdmin.name && newAdmin.user) {
                setAdmins([...admins, { ...newAdmin, id: Date.now().toString() }]);
                setNewAdmin({ name: '', user: '' });
              }
            }}>Crear Administrador</PillButton>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {admins.map(admin => (
            <div key={admin.id} className="flex items-center gap-3 p-4 bg-white border border-[#f2f0ed] rounded-[10px]">
              <div className="w-10 h-10 rounded-full bg-[#f2f0ed] flex items-center justify-center">
                <UserCog className="w-5 h-5 text-[#121212]" />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="font-semibold text-[14px] text-[#343433] truncate">{admin.name}</p>
                <p className="text-[12px] text-[#848281]">@{admin.user}</p>
              </div>
              <button onClick={() => setAdmins(admins.filter(a => a.id !== admin.id))} className="text-[#848281] hover:text-[#ff2b3a] p-1">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </FamilyCard>
    </div>
  );
}

function AnalysisPanel({ employees, selectedEmployeeId, setSelectedEmployeeId, employeeAnalysis, processedLogs, formatDuration }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <FamilyCard className="md:col-span-1 p-0">
         <div className="p-6 border-b border-[#f2f0ed]">
           <h3 className="font-semibold text-[17px]">Seleccionar Personal</h3>
         </div>
         <div className="p-2 space-y-1 max-h-[600px] overflow-y-auto">
           {employees.map(emp => (
             <button 
              key={emp.id}
              onClick={() => setSelectedEmployeeId(emp.id)}
              className={`w-full text-left p-4 rounded-lg transition-all flex items-center gap-3 ${selectedEmployeeId === emp.id ? 'bg-[#f6f4ef]' : 'hover:bg-[#fbfaf9]'}`}
             >
               <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[11px] font-bold shadow-sm">
                 {emp.name.charAt(0)}
               </div>
               <div className="overflow-hidden">
                 <p className="text-[14px] font-medium text-[#343433] truncate">{emp.name}</p>
                 <p className="text-[11px] text-[#848281]">{emp.area} • {emp.role}</p>
               </div>
             </button>
           ))}
         </div>
      </FamilyCard>

      <div className="md:col-span-2">
        {selectedEmployeeId ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="grid grid-cols-2 gap-6">
              <FamilyCard variant="cream" className="flex flex-col items-center text-center py-10">
                 <p className="text-[13px] text-[#848281] uppercase font-semibold mb-1">Total Horas</p>
                 <p className="text-[36px] font-bold text-[#121212]">{employeeAnalysis.totalHours}</p>
              </FamilyCard>
              <FamilyCard variant="cream" className="flex flex-col items-center text-center py-10">
                 <p className="text-[13px] text-[#848281] uppercase font-semibold mb-1">Promedio Diario</p>
                 <p className="text-[36px] font-bold text-[#121212]">{employeeAnalysis.avgPerDay}</p>
              </FamilyCard>
            </div>
            
            <FamilyCard>
              <h4 className="font-semibold text-[19px] mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#ff3e00]" />
                Horas por Jornada
              </h4>
              <div className="space-y-4">
                {processedLogs
                  .filter(l => l.employeeId === selectedEmployeeId && l.duration)
                  .slice(0, 10)
                  .map((l, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <span className="text-[13px] text-[#848281] w-24">
                        {new Date(l.timestamp).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                      </span>
                      <div className="flex-1 bg-[#f2f0ed] h-6 rounded-full overflow-hidden flex items-center">
                        <div 
                          className="bg-[#0090ff] h-full transition-all" 
                          style={{ width: `${Math.min(100, (l.duration / (1000*60*60*10)) * 100)}%` }}
                        />
                      </div>
                      <span className="text-[14px] font-medium text-[#121212] w-16 text-right">
                        {formatDuration(l.duration)}
                      </span>
                    </div>
                ))}
                {processedLogs.filter(l => l.employeeId === selectedEmployeeId && l.duration).length === 0 && (
                  <p className="text-center text-[#848281] py-8">No hay jornadas completas registradas aún.</p>
                )}
              </div>
            </FamilyCard>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-[#f2f0ed] rounded-[10px] p-12 min-h-[400px]">
             <Users className="w-12 h-12 text-[#c6c6c6] mb-4" />
             <p className="text-[#848281]">Selecciona a un miembro del equipo para ver su rendimiento detallado.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ListPanel({ activeTab, searchTerm, setSearchTerm, processedLogs, employees, setEmployees, formatDuration, setSelectedEmployeeId, setActiveTab }) {
  return (
    <FamilyCard className="p-0 overflow-hidden">
      <div className="p-8 border-b border-[#f2f0ed] flex flex-col md:flex-row md:items-center justify-between bg-white gap-4">
        <h3 className="font-semibold text-[23px] text-[#343433] tracking-tight">
          {activeTab === 'logs' ? 'Registros de Actividad' : 'Gestión de Equipo'}
        </h3>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c6c6c6]" />
          <input 
            type="text" 
            placeholder="Buscar..." 
            className="w-full bg-[#f8f7f4] border-none rounded-full py-2 pl-10 pr-4 text-[14px] outline-none focus:ring-1 focus:ring-[#ff3e00]"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#fbfaf9] border-b border-[#f2f0ed]">
              <th className="px-8 py-4 text-[11px] font-bold text-[#848281] uppercase tracking-widest">
                {activeTab === 'logs' ? 'Empleado' : 'Nombre'}
              </th>
              <th className="px-8 py-4 text-[11px] font-bold text-[#848281] uppercase tracking-widest">
                {activeTab === 'logs' ? 'Evento' : 'Cédula'}
              </th>
              <th className="px-8 py-4 text-[11px] font-bold text-[#848281] uppercase tracking-widest">
                {activeTab === 'logs' ? 'Fecha y Hora' : 'Sede / Área'}
              </th>
              <th className="px-8 py-4 text-[11px] font-bold text-[#848281] uppercase tracking-widest text-right">
                {activeTab === 'logs' ? 'Duración' : 'Acciones'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f2f0ed]">
            {activeTab === 'logs' ? (
              processedLogs
                .filter(l => l.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || l.cedula.includes(searchTerm))
                .map((log) => (
                  <tr key={log.id} className="hover:bg-[#fbfaf9] transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#f2f0ed] flex items-center justify-center text-[10px] font-bold">
                          {log.employeeName.charAt(0)}
                        </div>
                        <span className="font-medium text-[#343433]">{log.employeeName}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${log.type === 'entrada' ? 'bg-[#00ca4815] text-[#00ca48]' : 'bg-[#12121210] text-[#121212]'}`}>
                        {log.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-[#848281] text-[14px]">
                      {new Date(log.timestamp).toLocaleString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-8 py-5 text-right font-semibold text-[#121212]">
                      {log.duration ? (
                        <span className="text-[#0090ff]">{formatDuration(log.duration)}</span>
                      ) : log.type === 'entrada' ? (
                        <span className="text-[#c6c6c6] text-[12px] italic">En curso...</span>
                      ) : "--"}
                    </td>
                  </tr>
                ))
            ) : (
              employees
                .filter(e => e.name.toLowerCase().includes(searchTerm.toLowerCase()) || e.cedula.includes(searchTerm))
                .map((emp) => (
                  <tr key={emp.id} className="hover:bg-[#fbfaf9] transition-colors">
                    <td className="px-8 py-5">
                      <p className="font-medium text-[#343433]">{emp.name}</p>
                      <p className="text-[12px] text-[#848281]">{emp.role}</p>
                    </td>
                    <td className="px-8 py-5 text-[#474645] font-mono text-[14px]">{emp.cedula}</td>
                    <td className="px-8 py-5">
                      <p className="text-[#343433] text-[14px]">{emp.sede}</p>
                      <p className="text-[12px] text-[#848281]">{emp.area}</p>
                    </td>
                    <td className="px-8 py-5 text-right space-x-4">
                       <button 
                        onClick={() => { setSelectedEmployeeId(emp.id); setActiveTab('analysis'); }}
                        className="text-[13px] font-medium text-[#0090ff] hover:underline"
                      >
                        Análisis
                      </button>
                      <button 
                        onClick={() => setEmployees(employees.filter(e => e.id !== emp.id))}
                        className="text-[13px] font-medium text-[#ff2b3a] hover:underline"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </FamilyCard>
  );
}
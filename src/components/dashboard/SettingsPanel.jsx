import { useState } from 'react';
import { Building2, Briefcase, ShieldCheck, Trash2, UserCog } from 'lucide-react';
import FamilyCard from '../ui/FamilyCard';
import PillButton from '../ui/PillButton';

/**
 * @param {{ sedes: string[], setSedes: Function, areas: string[], setAreas: Function, admins: Array, setAdmins: Function }} props
 */
export default function SettingsPanel({ sedes, setSedes, areas, setAreas, admins, setAdmins }) {
  const [newSede, setNewSede] = useState('');
  const [newArea, setNewArea] = useState('');
  const [newAdmin, setNewAdmin] = useState({ name: '', user: '' });

  const addSede = () => {
    if (!newSede.trim()) return;
    setSedes(prev => [...prev, newSede.trim()]);
    setNewSede('');
  };

  const addArea = () => {
    if (!newArea.trim()) return;
    setAreas(prev => [...prev, newArea.trim()]);
    setNewArea('');
  };

  const addAdmin = () => {
    if (!newAdmin.name.trim() || !newAdmin.user.trim()) return;
    setAdmins(prev => [...prev, { ...newAdmin, id: Date.now().toString() }]);
    setNewAdmin({ name: '', user: '' });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <FamilyCard className="space-y-5">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[#ff3e00] flex-shrink-0" />
          <h3 className="font-semibold text-[17px] sm:text-[19px]">Gestión de Sedes</h3>
        </div>
        <div className="flex gap-2">
          <input
            placeholder="Nombre de sede..."
            className="flex-1 bg-[#f8f7f4] rounded-full px-4 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[#ff3e00] min-w-0"
            value={newSede}
            onChange={e => setNewSede(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addSede()}
          />
          <PillButton onClick={addSede}>Añadir</PillButton>
        </div>
        <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin">
          {sedes.map((s, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-[#fbfaf9] rounded-lg">
              <span className="text-[14px] font-medium truncate mr-2">{s}</span>
              <button
                onClick={() => setSedes(prev => prev.filter((_, idx) => idx !== i))}
                className="text-[#848281] hover:text-[#ff2b3a] flex-shrink-0 p-1"
                aria-label={`Eliminar ${s}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </FamilyCard>

      <FamilyCard className="space-y-5">
        <div className="flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-[#0090ff] flex-shrink-0" />
          <h3 className="font-semibold text-[17px] sm:text-[19px]">Gestión de Áreas</h3>
        </div>
        <div className="flex gap-2">
          <input
            placeholder="Nombre del área..."
            className="flex-1 bg-[#f8f7f4] rounded-full px-4 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[#ff3e00] min-w-0"
            value={newArea}
            onChange={e => setNewArea(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addArea()}
          />
          <PillButton onClick={addArea}>Añadir</PillButton>
        </div>
        <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin">
          {areas.map((a, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-[#fbfaf9] rounded-lg">
              <span className="text-[14px] font-medium truncate mr-2">{a}</span>
              <button
                onClick={() => setAreas(prev => prev.filter((_, idx) => idx !== i))}
                className="text-[#848281] hover:text-[#ff2b3a] flex-shrink-0 p-1"
                aria-label={`Eliminar ${a}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </FamilyCard>

      <FamilyCard className="md:col-span-2 space-y-5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#00ca48] flex-shrink-0" />
          <h3 className="font-semibold text-[17px] sm:text-[19px]">Gestor de Usuarios (Admins)</h3>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 bg-[#f8f7f4] p-4 sm:p-6 rounded-[12px]">
          <div className="flex-1 space-y-1">
            <label className="text-[11px] font-bold text-[#848281] uppercase">Nombre completo</label>
            <input
              className="w-full bg-white rounded-lg p-2 outline-none focus:ring-2 focus:ring-[#ff3e00] text-[14px]"
              value={newAdmin.name}
              onChange={e => setNewAdmin(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Ej: Carlos López"
            />
          </div>
          <div className="flex-1 space-y-1">
            <label className="text-[11px] font-bold text-[#848281] uppercase">Usuario / ID</label>
            <input
              className="w-full bg-white rounded-lg p-2 outline-none focus:ring-2 focus:ring-[#ff3e00] text-[14px]"
              value={newAdmin.user}
              onChange={e => setNewAdmin(prev => ({ ...prev, user: e.target.value }))}
              placeholder="Ej: carlos_01"
            />
          </div>
          <div className="flex items-end">
            <PillButton variant="orange" onClick={addAdmin} className="w-full sm:w-auto">
              Crear Administrador
            </PillButton>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {admins.map(admin => (
            <div key={admin.id} className="flex items-center gap-3 p-4 bg-white border border-[#f2f0ed] rounded-[10px]">
              <div className="w-10 h-10 rounded-full bg-[#f2f0ed] flex items-center justify-center flex-shrink-0">
                <UserCog className="w-5 h-5 text-[#121212]" />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="font-semibold text-[14px] text-[#343433] truncate">{admin.name}</p>
                <p className="text-[12px] text-[#848281]">@{admin.user}</p>
              </div>
              <button
                onClick={() => setAdmins(prev => prev.filter(a => a.id !== admin.id))}
                className="text-[#848281] hover:text-[#ff2b3a] p-1 flex-shrink-0"
                aria-label={`Eliminar ${admin.name}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </FamilyCard>
    </div>
  );
}

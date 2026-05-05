import { X } from 'lucide-react';
import FamilyCard from '../ui/FamilyCard';
import PillButton from '../ui/PillButton';

/**
 * @param {{ sedes: string[], areas: string[], roles: string[], onAdd: (emp: object) => void, onClose: () => void }} props
 */
export default function AddEmployeeModal({ sedes, areas, roles, onAdd, onClose }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    onAdd({
      id: Date.now().toString(),
      name: data.get('name'),
      cedula: data.get('cedula'),
      role: data.get('role'),
      area: data.get('area'),
      sede: data.get('sede')
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-[#343433]/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <FamilyCard className="w-full max-w-[480px] relative z-10 p-6 sm:p-10 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-[20px] sm:text-[23px] font-semibold text-[#121212]">Nuevo Empleado</h4>
          <button
            onClick={onClose}
            className="text-[#848281] hover:text-[#121212] p-1"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1 col-span-2">
              <label className="text-[11px] font-bold text-[#848281] uppercase">Nombre Completo</label>
              <input
                name="name"
                required
                className="w-full bg-[#f8f7f4] rounded-[8px] p-3 outline-none focus:ring-2 focus:ring-[#ff3e00] text-[15px]"
                placeholder="Ej: María García"
              />
            </div>
            <div className="space-y-1 col-span-2">
              <label className="text-[11px] font-bold text-[#848281] uppercase">Cédula</label>
              <input
                name="cedula"
                required
                inputMode="numeric"
                pattern="[0-9]*"
                className="w-full bg-[#f8f7f4] rounded-[8px] p-3 outline-none focus:ring-2 focus:ring-[#ff3e00] text-[15px]"
                placeholder="Ej: 10293847"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[#848281] uppercase">Sede</label>
              <select
                name="sede"
                className="w-full bg-[#f8f7f4] rounded-[8px] p-3 outline-none focus:ring-2 focus:ring-[#ff3e00] text-[15px]"
              >
                {sedes.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[#848281] uppercase">Área</label>
              <select
                name="area"
                className="w-full bg-[#f8f7f4] rounded-[8px] p-3 outline-none focus:ring-2 focus:ring-[#ff3e00] text-[15px]"
              >
                {areas.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
            <div className="space-y-1 col-span-2">
              <label className="text-[11px] font-bold text-[#848281] uppercase">Rol</label>
              <select
                name="role"
                className="w-full bg-[#f8f7f4] rounded-[8px] p-3 outline-none focus:ring-2 focus:ring-[#ff3e00] text-[15px]"
              >
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <PillButton type="submit" className="flex-1" variant="orange">
              Registrar
            </PillButton>
            <PillButton type="button" variant="light" className="flex-1" onClick={onClose}>
              Cancelar
            </PillButton>
          </div>
        </form>
      </FamilyCard>
    </div>
  );
}

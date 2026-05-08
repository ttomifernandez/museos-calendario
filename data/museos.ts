export interface Activity {
  id: string;
  museo: string;
  titulo: string;
  fecha: string;
  hora: string;
  descripcion: string;
}

export interface Museum {
  id: string;
  nombre: string;
  ciudad: string;
  color: string;
}

export const museos: Museum[] = [
  { id: 'bam', nombre: 'Museo Arqueológico', ciudad: 'Córdoba', color: 'bg-blue-100' },
  { id: 'mbam', nombre: 'Museo Bellas Artes', ciudad: 'Mendoza', color: 'bg-purple-100' },
  { id: 'mnba', nombre: 'Museo Nacional de Bellas Artes', ciudad: 'Buenos Aires', color: 'bg-pink-100' },
  { id: 'mnp', nombre: 'Museo Nacional de la Plata', ciudad: 'La Plata', color: 'bg-green-100' },
  { id: 'mh', nombre: 'Museo de Historia', ciudad: 'Rosario', color: 'bg-yellow-100' },
  { id: 'mac', nombre: 'Museo de Arte Contemporáneo', ciudad: 'Salta', color: 'bg-red-100' },
  { id: 'mj', nombre: 'Museo Judio', ciudad: 'Buenos Aires', color: 'bg-amber-100' },
  { id: 'mm', nombre: 'Museo del Mate', ciudad: 'Misiones', color: 'bg-lime-100' },
  { id: 'mt', nombre: 'Museo Tango', ciudad: 'Buenos Aires', color: 'bg-cyan-100' },
  { id: 'mc', nombre: 'Museo Córdoba', ciudad: 'Córdoba', color: 'bg-indigo-100' },
];

export const activitiesEjemplo: Activity[] = [
  { id: '1', museo: 'bam', titulo: 'Exposición de Cerámica Prehispánica', fecha: '2025-05-10', hora: '10:00', descripcion: 'Obras maestras de civilizaciones antiguas' },
  { id: '2', museo: 'mbam', titulo: 'Taller de Pintura Moderna', fecha: '2025-05-15', hora: '14:00', descripcion: 'Técnicas contemporáneas' },
  { id: '3', museo: 'mnba', titulo: 'Colección de Goya', fecha: '2025-05-20', hora: '11:00', descripcion: 'Obras maestras españolas' },
  { id: '4', museo: 'mnp', titulo: 'Fósiles Prehistóricos', fecha: '2025-06-05', hora: '09:00', descripcion: 'Descubrimientos paleontológicos' },
  { id: '5', museo: 'mh', titulo: 'Historia Argentina del Siglo XIX', fecha: '2025-06-12', hora: '15:00', descripcion: 'Periodo independentista' },
  { id: '6', museo: 'mac', titulo: 'Arte Digital Interactivo', fecha: '2025-06-18', hora: '16:00', descripcion: 'Instalaciones modernas' },
  { id: '7', museo: 'mj', titulo: 'Tradiciones Judías en Argentina', fecha: '2025-07-08', hora: '10:30', descripcion: 'Historia y cultura' },
  { id: '8', museo: 'mm', titulo: 'Ceremonia del Mate Tradicional', fecha: '2025-07-14', hora: '13:00', descripcion: 'Rituales y costumbres' },
  { id: '9', museo: 'mt', titulo: 'Historia del Tango Argentino', fecha: '2025-07-22', hora: '19:00', descripcion: 'Música, danza y poesía' },
  { id: '10', museo: 'mc', titulo: 'Arte Cordobés Contemporáneo', fecha: '2025-08-10', hora: '14:00', descripcion: 'Artistas locales actuales' },
];

'use client';

import { museos } from '@/data/museos';

interface MuseoFilterProps {
  selectedMuseo: string | null;
  onSelect: (museoId: string | null) => void;
}

export default function MuseoFilter({ selectedMuseo, onSelect }: MuseoFilterProps) {
  return (
    <div className="mb-6">
      <h3 className="font-bold text-gray-800 mb-3">Filtrar por Museo</h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onSelect(null)}
          className={`px-4 py-2 rounded-full transition ${
            selectedMuseo === null
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          Todos
        </button>
        {museos.map(museo => (
          <button
            key={museo.id}
            onClick={() => onSelect(museo.id)}
            className={`px-4 py-2 rounded-full transition ${
              selectedMuseo === museo.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            {museo.nombre}
          </button>
        ))}
      </div>
    </div>
  );
}

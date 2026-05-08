'use client';

import { Activity, museos } from '@/data/museos';

export default function ActivityCard({ activity }: { activity: Activity }) {
  const museo = museos.find(m => m.id === activity.museo);
  
  return (
    <div className="bg-white border-l-4 border-blue-500 rounded-lg shadow p-4 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h4 className="font-bold text-gray-900">{activity.titulo}</h4>
          <p className="text-sm text-gray-600">{museo?.nombre}</p>
        </div>
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{museo?.ciudad}</span>
      </div>
      <div className="flex gap-4 text-sm text-gray-700 mb-2">
        <span>📅 {activity.fecha}</span>
        <span>⏰ {activity.hora}</span>
      </div>
      <p className="text-sm text-gray-600">{activity.descripcion}</p>
    </div>
  );
}

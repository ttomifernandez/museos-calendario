'use client';

import { Activity, museos } from '@/data/museos';
import ActivityCard from './ActivityCard';

interface CalendarViewProps {
  activities: Activity[];
  month: number;
  year: number;
  selectedMuseo: string | null;
}

export default function CalendarView({ activities, month, year, selectedMuseo }: CalendarViewProps) {
  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  
  const filtered = activities.filter(a => {
    const [y, m] = a.fecha.split('-');
    const match = parseInt(m) === month + 1 && parseInt(y) === year;
    if (!selectedMuseo) return match;
    return match && a.museo === selectedMuseo;
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  
  const days = Array(firstDay).fill(null).concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">{monthNames[month]} {year}</h2>
      
      {/* Calendario Grid */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-8">
        <div className="grid grid-cols-7 gap-2">
          {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sab'].map(day => (
            <div key={day} className="text-center font-bold text-gray-600 py-2">{day}</div>
          ))}
          {days.map((day, idx) => (
            <div key={idx} className="aspect-square flex items-center justify-center border rounded p-1 min-h-16">
              {day && (
                <div className="text-sm">
                  <div className="font-bold text-gray-700">{day}</div>
                  <div className="text-xs text-blue-600 mt-1">
                    {filtered.filter(a => parseInt(a.fecha.split('-')[2]) === day).length > 0 && '●'}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Actividades del Mes */}
      <div>
        <h3 className="text-xl font-bold mb-4 text-gray-800">Actividades ({filtered.length})</h3>
        {filtered.length > 0 ? (
          <div className="grid gap-4">
            {filtered.map(activity => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No hay actividades en este mes</p>
        )}
      </div>
    </div>
  );
}

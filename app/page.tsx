'use client';

import { useState, useEffect } from 'react';
import CalendarView from '@/components/CalendarView';
import MuseoFilter from '@/components/MuseoFilter';
import MonthNav from '@/components/MonthNav';
import { activitiesEjemplo, Activity } from '@/data/museos';

export default function Home() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [selectedMuseo, setSelectedMuseo] = useState<string | null>(null);

  // Cargar datos del localStorage al inicio
  useEffect(() => {
    const stored = localStorage.getItem('activities');
    if (stored) {
      setActivities(JSON.parse(stored));
    } else {
      setActivities(activitiesEjemplo);
      localStorage.setItem('activities', JSON.stringify(activitiesEjemplo));
    }
  }, []);

  const handleMonthChange = (newMonth: number, newYear: number) => {
    setMonth(newMonth);
    setYear(newYear);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold">📅 Calendario de Museos</h1>
          <p className="text-blue-100 mt-2">Explora actividades en los principales museos</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto py-8 px-4">
        <MonthNav month={month} year={year} onMonthChange={handleMonthChange} />
        <MuseoFilter selectedMuseo={selectedMuseo} onSelect={setSelectedMuseo} />
        <CalendarView activities={activities} month={month} year={year} selectedMuseo={selectedMuseo} />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-6 mt-12">
        <p className="text-gray-400">© 2025 Calendario de Museos - Creado con Next.js</p>
      </footer>
    </div>
  );
}

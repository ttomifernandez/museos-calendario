'use client';

interface MonthNavProps {
  month: number;
  year: number;
  onMonthChange: (month: number, year: number) => void;
}

export default function MonthNav({ month, year, onMonthChange }: MonthNavProps) {
  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  
  const prevMonth = () => {
    if (month === 0) {
      onMonthChange(11, year - 1);
    } else {
      onMonthChange(month - 1, year);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      onMonthChange(0, year + 1);
    } else {
      onMonthChange(month + 1, year);
    }
  };

  return (
    <div className="flex justify-between items-center mb-6 bg-blue-50 p-4 rounded-lg">
      <button
        onClick={prevMonth}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        ← Anterior
      </button>
      <h2 className="text-2xl font-bold text-gray-900">
        {monthNames[month]} {year}
      </h2>
      <button
        onClick={nextMonth}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Siguiente →
      </button>
    </div>
  );
}

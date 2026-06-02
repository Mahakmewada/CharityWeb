"use client";

const CalendarWidget: React.FC = () => {
  const days: string[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const prevMonthDates: number[] = [26, 27, 28, 29, 30, 31];
  const currentMonthDates: number[] = Array.from({ length: 31 }, (_, i) => i + 1);
  const nextMonthDates: number[] = [1, 2, 3, 4, 5, 6];

  const today = 15;

  return (
    <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-50 h-full flex flex-col font-canela w-full">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-[#010101]">Calendar</h2>

        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            <button className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 rounded border border-gray-200 text-[10px] transition-all cursor-pointer">
              &lt;
            </button>

            <button className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 rounded border border-gray-200 text-[10px] transition-all cursor-pointer">
              &gt;
            </button>
          </div>

          <span className="font-medium text-[16px] text-[#010101]">
            Mar 2026
          </span>
        </div>
      </div>

      {/* Days Row */}
      <div className="grid grid-cols-7 mb-4 text-center">
        {days.map((day: string) => (
          <div key={day} className="text-[13px] font-medium text-gray-400">
            {day}
          </div>
        ))}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-7 text-center flex-grow">
        
        {/* Previous Month */}
        {prevMonthDates.map((date: number, i: number) => (
          <div
            key={`prev-${i}`}
            className="text-gray-200 text-[14px] font-light flex items-center justify-center"
          >
            {date}
          </div>
        ))}

        {/* Current Month */}
        {currentMonthDates.map((date: number) => {
          const isToday = date === today;

          return (
            <div key={date} className="flex justify-center items-center">
              <div
                className={`w-9 h-9 flex items-center justify-center text-[14px] font-medium cursor-pointer transition-all
                ${
                  isToday
                    ? "bg-[#D90102] text-white rounded-full shadow-md"
                    : "text-[#010101] hover:bg-gray-50 rounded-full"
                }`}
              >
                {date}
              </div>
            </div>
          );
        })}

        {/* Next Month */}
        {nextMonthDates.map((date: number, i: number) => (
          <div
            key={`next-${i}`}
            className="text-gray-200 text-[14px] font-light flex items-center justify-center"
          >
            {date}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarWidget;
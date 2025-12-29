import { ChevronLeft, ChevronRight } from 'lucide-react';

type Props = {
  currentMonth: Date;
  view: 'monthly' | 'weekly';
  onPrev: () => void;
  onNext: () => void;
  onViewChange: (view: 'monthly' | 'weekly') => void;
};

export default function CalendarHeader({
  currentMonth,
  view,
  onPrev,
  onNext,
  onViewChange,
}: Props) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500 font-bold">
          {currentMonth.toLocaleString('default', { month: 'long' })}{' '}
          <span className="font-bold text-gray-900">{currentMonth.getFullYear()}</span>
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span onClick={onPrev} className="p-1">
          <ChevronLeft size={16} />
        </span>
        <span className="text-sm text-gray-900 font-bold">
          {currentMonth.toLocaleString('default', { month: 'long' })}
        </span>
        <span onClick={onNext} className="p-1">
          <ChevronRight size={16} />
        </span>
      </div>

      <div className="flex items-center border rounded-md overflow-hidden">
        {(['monthly', 'weekly'] as const).map((mode) => (
          <button
            key={mode}
            onClick={() => onViewChange(mode)}
            className={`px-3 py-1 text-xs ${
              view === mode ? 'bg-black! text-white' : 'text-gray-500! hover:bg-gray-100'
            }`}
          >
            {mode === 'monthly' ? 'Monthly' : 'Weekly'}
          </button>
        ))}
      </div>
    </div>
  );
}

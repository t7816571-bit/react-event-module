type StepperProps = {
  step: number;
};

const steps = [
  { id: 1, label: 'Basic Details' },
  { id: 2, label: 'Schedule' },
  { id: 3, label: 'Access and Participants' },
];

export default function Stepper({ step }: StepperProps) {
  return (
    <div className="flex flex-col gap-8 p-6 w-[250px] border-r bg-white rounded-l-xl">
      {steps.map((s, index) => {
        const isActive = step === s.id;
        const isCompleted = step > s.id;

        return (
          <div key={s.id} className="flex items-start gap-4 relative">
            {/* CIRCLE */}
            <div
              className={`
                w-7 h-7 flex items-center justify-center rounded-full border
                ${isActive && 'bg-[#15243B] border-[#15243B] text-white'}
                ${isCompleted && 'bg-white border-[#15243B] text-[#15243B]'}
                ${!isActive && !isCompleted && 'border-gray-300 text-gray-400'}
              `}
            >
              {isCompleted ? '✓' : s.id}
            </div>

            {/* LABEL */}
            <div>
              <div
                className={`
                  text-[15px]
                  ${isActive ? 'text-[#15243B] font-semibold' : 'text-gray-500'}
                `}
              >
                {s.label}
              </div>
            </div>

            {/* DOTTED LINE */}
            {index !== steps.length - 1 && (
              <div className="absolute left-3 top-8 w-[5px] h-10 border-l border-dotted border-gray-300"></div>
            )}
          </div>
        );
      })}
    </div>
  );
}

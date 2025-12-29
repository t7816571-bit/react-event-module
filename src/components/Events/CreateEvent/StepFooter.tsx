type StepButtonsProps = {
  showCancel?: boolean; // Only Step 1
  onCancel?: () => void; // Reset
  onBack?: () => void; // For steps 2,3,4
  onNext: () => void; // Continue / Next
  disabled?: boolean; // Continue disabled state
};

export default function StepButtons({
  showCancel,
  onCancel,
  onBack,
  onNext,
  disabled,
}: StepButtonsProps) {
  return (
    <div className="flex justify-between mt-10">
      {/* LEFT SIDE BUTTON → Cancel OR Back */}
      {showCancel ? (
        <button onClick={onCancel} className="px-6 py-3 rounded-md bg-[#15243B]! text-white">
          Cancel
        </button>
      ) : onBack ? (
        <button onClick={onBack} className="px-6 py-3 rounded-md bg-[#15243B]! text-white">
          Back
        </button>
      ) : (
        <div></div>
      )}

      {/* RIGHT SIDE BUTTON → Continue */}
      <button
        onClick={onNext}
        disabled={disabled}
        className={`px-6 py-3 rounded-md font-medium 
          ${disabled ? 'bg-gray-300! text-gray-600!' : 'bg-[#15243B]! text-white!'}
        `}
      >
        Continue
      </button>
    </div>
  );
}

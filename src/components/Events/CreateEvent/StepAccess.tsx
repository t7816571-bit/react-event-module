import { useFormContext } from 'react-hook-form';

type StepAccessProps = {
  onNext: () => void;
  prevStep: () => void;
  isEditMode?: boolean; // Hide Continue button in edit mode
};

function StepAccess({ onNext, prevStep, isEditMode = false }: StepAccessProps) {
  const { register } = useFormContext();

  return (
    <div className="w-full max-w-[720px] ml-10 mt-4">
      <h2 className="text-[22px] font-semibold text-[#15243B] mb-6">Access & Participants</h2>

      {/* MEETING URL */}
      <div className="flex flex-col gap-1 mb-5">
        <label className="text-[14px] font-medium text-[#15243B]">Meeting URL (Optional)</label>

        <input
          {...register('meetingUrl')}
          placeholder="Paste meeting link"
          className="
            w-full h-[50px] px-3
            border border-[#D0D5DD] rounded-md
            text-[14px]
            placeholder:text-gray-400
            focus:outline-none focus:ring-2 focus:ring-[#15243B]/20
          "
        />
      </div>

      {/* CAPACITY */}
      <div className="flex flex-col gap-1 mb-5">
        <label className="text-[14px] font-medium text-[#15243B] flex items-center gap-1">
          Capacity
          <span className="text-gray-400 cursor-pointer text-[12px]">ⓘ</span>
        </label>

        <input
          type="number"
          min="1"
          {...register('capacity', { required: true })}
          placeholder="Enter max seats"
          className="
            w-[220px] h-[50px] px-3
            border border-[#D0D5DD] rounded-md
            text-[14px]
            placeholder:text-gray-400
            focus:outline-none focus:ring-2 focus:ring-[#15243B]/20
          "
        />
      </div>

      {/* TOGGLES */}
      <div className="flex flex-col gap-5 mt-4">
        {/* SEND NOTIFICATION */}
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register('sendNotification')}
            className="w-4 h-4 accent-[#15243B]"
          />
          <span className="text-[14px] text-[#15243B]">Send attendance notifications</span>
        </label>

        {/* SHOW PARTICIPANT LIST */}
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register('showParticipantList')}
            className="w-4 h-4 accent-[#15243B]"
          />
          <span className="text-[14px] text-[#15243B]">Show participant list to students</span>
        </label>
      </div>

      {/* BUTTONS */}
      {!isEditMode && (
        <div className="flex justify-between mt-16 w-full border-t pt-6">
          <button
            onClick={prevStep}
            className="w-[320px] h-[50px] border rounded-md text-[#15243B]! bg-white! font-medium"
          >
            Back
          </button>

          <button
            onClick={onNext}
            className="
              w-[200px] h-[50px] rounded-md font-medium text-white! bg-[#15243B]!
            "
          >
            Continue
          </button>
        </div>
      )}
      
      {isEditMode && (
        <div className="flex justify-start mt-16 w-full border-t pt-6">
          <button
            onClick={prevStep}
            className="w-[320px] h-[50px] border rounded-md text-[#15243B]! bg-white! font-medium"
          >
            Back
          </button>
        </div>
      )}
    </div>
  );
}

export default StepAccess;

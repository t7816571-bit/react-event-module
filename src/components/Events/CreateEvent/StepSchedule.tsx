import { useFormContext } from 'react-hook-form';
import StepButtons from './StepFooter';

type StepScheduleProps = {
  onNext: () => void;
  prevStep: () => void;
};

function StepSchedule({ onNext, prevStep }: StepScheduleProps) {
  const { register, watch } = useFormContext();

  const eventType = watch('eventType'); // one-time | recurring
  const date = watch('date');
  const repeatFrequency = watch('repeatFrequency');
  const recurrence = watch('recurrence');
  const startingDate = watch('startingDate');
  const startTime = watch('startTime');
  const endTime = watch('endTime');
  let canContinue = false;

  if (eventType === 'one-time') {
    canContinue = date && startTime && endTime;
  }

  if (eventType === 'recurring') {
    canContinue = repeatFrequency && recurrence > 0 && startingDate && startTime && endTime;
  }

  return (
    <div className="w-full max-w-[720px] ml-10 mt-4">
      <h2 className="text-[22px] font-semibold text-[#15243B] mb-6">Schedule</h2>

      {/* EVENT TYPE */}
      <div className="mb-6">
        <label className="text-[14px] font-medium text-[#15243B] mb-2 block">Event Type</label>

        <div className="flex gap-6">
          {/* One-time */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="one-time"
              {...register('eventType')}
              className="w-4 h-4 accent-[#15243B]"
            />
            <span className="text-[14px] text-[#15243B]">One-time Event</span>
          </label>

          {/* Recurring */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="recurring"
              {...register('eventType')}
              className="w-4 h-4 accent-[#15243B]"
            />
            <span className="text-[14px] text-[#15243B]">Recurring Event</span>
          </label>
        </div>
      </div>

      {/* CONDITIONAL UI one time and recurring */}
      {eventType === 'one-time' && (
        <div className="flex flex-col gap-5">
          {/* DATE */}
          <div className="flex flex-col gap-1">
            <label className="text-[14px] font-medium text-[#15243B] ">Date</label>
            <input
              type="date"
              {...register('date', { required: true })}
              className="
          w-[320px] h-[50px] px-3 
          border border-[#D0D5DD] rounded-md
          text-[14px] text-[#15243B]
          focus:outline-none focus:ring-2 focus:ring-[#15243B]/20
        "
            />
          </div>

          {/* TIME FIELDS */}
          <div className="flex gap-6">
            {/* START TIME */}
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-medium text-[#15243B]">Start Time</label>
              <input
                type="time"
                {...register('startTime', { required: true })}
                className="
            w-[320px] h-[50px] px-3
            border border-[#D0D5DD] rounded-md
            text-[14px]
            focus:outline-none focus:ring-2 focus:ring-[#15243B]/20
          "
              />
            </div>

            {/* END TIME */}
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-medium text-[#15243B]">End Time</label>
              <input
                type="time"
                {...register('endTime', { required: true })}
                className="
            w-[320px] h-[50px] px-3
            border border-[#D0D5DD] rounded-md
            text-[14px]
            focus:outline-none focus:ring-2 focus:ring-[#15243B]/20
          "
              />
            </div>
          </div>
        </div>
      )}
      {/* CONDITIONAL for recurring */}
      {eventType === 'recurring' && (
        <div className="flex flex-col gap-6">
          <div className="flex gap-10">
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-medium text-[#15243B]">Repeat Frequency</label>

              <select
                {...register('repeatFrequency', { required: true })}
                className="
          w-[320px] h-[50px] px-3
          border border-[#D0D5DD] rounded-md
          text-[14px] text-[#15243B]
          focus:outline-none focus:ring-2 focus:ring-[#15243B]/20
          bg-white
        "
              >
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-medium text-[#15243B]">Recurrence Count</label>

              <input
                type="number"
                min="1"
                {...register('recurrence', { required: true })}
                className="
          w-[320px] h-[50px] px-3
          border border-[#D0D5DD] rounded-md
          text-[14px] text-[#15243B]
          focus:outline-none focus:ring-2 focus:ring-[#15243B]/20
        "
              />
            </div>
          </div>

          {/* STARTING DATE */}
          <div className="flex flex-col gap-1">
            <label className="text-[14px] font-medium text-[#15243B]">Starting Date</label>

            <input
              type="date"
              {...register('startingDate', { required: true })}
              className="
          w-[320px] h-[50px] px-3
          border border-[#D0D5DD] rounded-md
          text-[14px] text-[#15243B]
          focus:outline-none focus:ring-2 focus:ring-[#15243B]/20
        "
            />
          </div>

          {/* TIME FIELDS */}
          <div className="flex gap-6">
            {/* START TIME */}
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-medium text-[#15243B]">Start Time</label>

              <input
                type="time"
                {...register('startTime', { required: true })}
                className="
            w-[320px] h-[50px] px-3
            border border-[#D0D5DD] rounded-md
            text-[14px]
            focus:outline-none focus:ring-2 focus:ring-[#15243B]/20
          "
              />
            </div>

            {/* END TIME */}
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-medium text-[#15243B]">End Time</label>

              <input
                type="time"
                {...register('endTime', { required: true })}
                className="
            w-[320px] h-[50px] px-3
            border border-[#D0D5DD] rounded-md
            text-[14px]
            focus:outline-none focus:ring-2 focus:ring-[#15243B]/20
          "
              />
            </div>
          </div>
        </div>
      )}

      {/* Buttons */}

      <StepButtons onBack={prevStep} onNext={onNext} disabled={!canContinue} />
    </div>
  );
}

export default StepSchedule;

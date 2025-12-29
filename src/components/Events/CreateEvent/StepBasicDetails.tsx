import { useFormContext } from 'react-hook-form';
import UploadImageSection from './UploadImageSection';
import StepButtons from './StepFooter';

type StepBasicDetailsProps = {
  onNext: () => void;
};

function StepBasicDetails({ onNext }: StepBasicDetailsProps) {
  const { register, watch, formState, reset } = useFormContext();
  return (
    <>
      <div className="max-w-3xl">
        <h2 className="text-xl font-semibold mb-6">Basic Details</h2>

        {/* title field */}
        <div className="mb-5">
          <label className=" block text-sm font-medium mb-1">Title</label>
          <input
            {...register('title', { required: true })}
            type="text"
            placeholder="Enter event title"
            className="w-full border rounded-md p-3"
          />
        </div>
        {/* description filed*/}
        <div className="mb-5">
          <label className="block text-sm font-medium mb-1">Description</label>
          <span className="text-[12px] text-gray-500">{watch('description')?.length || 0}/100</span>
          <textarea
            {...register('description', { required: true, maxLength: 100 })}
            placeholder="Enter course description (max 100 characters)"
            className=" w-full border rounded-md p-3 h-[120px]"
          />
        </div>
        {/* Event Graphic Upload */}
        <UploadImageSection />

        {/* buttons */}
        <StepButtons
          showCancel={true}
          onCancel={() => reset()}
          onNext={onNext}
          disabled={!formState.isValid}
        />
      </div>
    </>
  );
}
export default StepBasicDetails;

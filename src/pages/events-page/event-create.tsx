import StepAccess from '@/components/Events/CreateEvent/StepAccess';
import StepBasicDetails from '@/components/Events/CreateEvent/StepBasicDetails';
import Stepper from '@/components/Events/CreateEvent/Stepper';
import StepReview from '@/components/Events/CreateEvent/StepReview';
import StepSchedule from '@/components/Events/CreateEvent/StepSchedule';
import MainLayout from '@/components/layout/MainLayout';
import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';


function EventCreatePage() {
  const [step, setStep] = useState(1);
  function nextStep() {
    setStep((prev) => prev + 1);
  }
  function prevStep() {
    setStep((prev) => Math.max(1, prev - 1));
  }
  const eventDefaultValues = {
    title: '',
    description: '',
    image: null,
    eventType: 'one-time',
    date: '',
    startTime: '',
    endTime: '',
    repeatFrequency: 'Daily',
    recurrence: 1,
    startingDate: '',
    meetingUrl: '',
    capacity: '',
    sendNotification: false,
    showParticipantList: false,
  };

  const methods = useForm({
    defaultValues: eventDefaultValues,
    mode: 'onChange',
  });

  return (
    <MainLayout activePage="events">
      <FormProvider {...methods}>
        <div className="flex w-full h-full">
          {/* LEFT SIDE STEPPER */}
          <div className="w-[260px] border-r bg-white">
            <Stepper step={step} />
          </div>

          {/* RIGHT SIDE CONTENT */}
          <div className="flex-1 p-10">
            {step === 1 && <StepBasicDetails onNext={nextStep} />}
            {step === 2 && <StepSchedule onNext={nextStep} prevStep={prevStep} />}
            {step === 3 && <StepAccess onNext={nextStep} prevStep={prevStep} />}
            {step === 4 && <StepReview prevStep={prevStep} goToStep={setStep} />}
          </div>
        </div>
      </FormProvider>
    </MainLayout>
  );
}
export default EventCreatePage;

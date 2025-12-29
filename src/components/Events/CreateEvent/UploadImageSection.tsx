import { useEffect, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

function UploadImageSection() {
  const { control, watch } = useFormContext();
  const Image = watch('image');
  const [preview, Setpeview] = useState<string | null>(null);
  useEffect(() => {
    if (Image instanceof File) {
      const url = URL.createObjectURL(Image);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      Setpeview(url);
      return () => URL.revokeObjectURL(url);
    }

    Setpeview(null);
  }, [Image]);
  return (
    <>
      <div className="mb-6">
        <label className="text-[14px] font-medium text-[#15243B]">
          Event Graphic <span className="text-gray-400">(Optional)</span>{' '}
        </label>
        <Controller
          name="image"
          control={control}
          render={({ field: { onChange } }) => (
            <label
              className=" mt-2 w-[330px] h-[130px]
          border-2 border-dashed border-[#D0D5DD]
          bg-[#F9FAFB]
          rounded-md cursor-pointer
          flex flex-col items-center justify-center
          gap-2"
            >
              {preview ? (
                <img src={preview} className="w-full h-full object-cover rounded-md" />
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  <span className="text-[13px] text-[#15243B] font-medium">
                    Upload Event Graphic
                  </span>
                </>
              )}

              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => onChange(e.target.files?.[0] || null)}
              />
            </label>
          )}
        />
      </div>
    </>
  );
}
export default UploadImageSection;

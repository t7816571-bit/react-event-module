// components/Events/RSVPToggle.tsx
import { Button } from '@/components/ui/button';

type Props = {
  isGoing: boolean;
  onToggle: () => void;
};

export default function RSVPToggle({ isGoing, onToggle }: Props) {
  return (
    <Button
      size="sm"
      onClick={onToggle}
      className={`${
        isGoing
          ? '!bg-green-600 !text-white hover:!bg-green-700'
          : '!bg-blue-600 !text-white hover:!bg-blue-700'
      }`}
    >
      {isGoing ? 'Going' : 'Mark as Going'}
    </Button>
  );
}

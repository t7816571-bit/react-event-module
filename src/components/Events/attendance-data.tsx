// components/Events/attendee-data.ts
export type Attendee = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
};

export const ATTENDEES: Attendee[] = [
  {
    id: '1',
    name: 'Cody Fisher',
    avatar: 'https://i.pravatar.cc/100?img=1',
    online: true,
  },
  {
    id: '2',
    name: 'Jenny Wilson',
    avatar: 'https://i.pravatar.cc/100?img=2',
    online: true,
  },
  {
    id: '3',
    name: 'Eleanor Pena',
    avatar: 'https://i.pravatar.cc/100?img=3',
    online: false,
  },
  {
    id: '4',
    name: 'Brooklyn Simmons',
    avatar: 'https://i.pravatar.cc/100?img=4',
    online: false,
  },
  {
    id: '5',
    name: 'Ronald Richards',
    avatar: 'https://i.pravatar.cc/100?img=5',
    online: true,
  },
];

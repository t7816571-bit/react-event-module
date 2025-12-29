import CourseDetail from '@/pages/CourseDetail';
import Courses from '@/pages/Courses';
import EventCreatePage from '@/pages/events-page/event-create';
import EventPage from '@/pages/events-page/event-page';
import MyLearning from '@/pages/MyLearning';

export const routes = [
  { path: '/', element: <Courses /> },
  { path: '/events', element: <EventPage /> },
  { path: '/event/create', element: <EventCreatePage /> },
  { path: '/courses', element: <Courses /> },
  { path: '/my-learning', element: <MyLearning /> },
  { path: '/course/:courseId', element: <CourseDetail /> },
];

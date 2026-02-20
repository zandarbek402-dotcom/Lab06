// src/CourseDetail.tsx
import { useParams, useLoaderData } from 'react-router-dom';

const CourseDetail = () => {
  const { id } = useParams();
  const { course } = useLoaderData() as { course: { title: string, instructor: string, description: string } };

  return (
    <div className="course-detail">
      <h2>{course.title}</h2>
      <p>Instructor: {course.instructor}</p>
      <p>{course.description}</p>
      <p>Course ID: {id}</p>
    </div>
  );
};

export default CourseDetail;

// src/Courses.tsx
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import './Courses.css';

const courses = [
  { id: 1, title: 'Mathematics 101', instructor: 'Prof. Smith' },
  { id: 2, title: 'Computer Science 101', instructor: 'Prof. Johnson' },
  { id: 3, title: 'Physics 101', instructor: 'Prof. Lee' },
];

const Courses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortedCourses, setSortedCourses] = useState(courses);
  const sortOrder = searchParams.get('sort') || 'asc';

  useEffect(() => {
    const sorted = [...courses].sort((a, b) =>
      sortOrder === 'desc' ? b.title.localeCompare(a.title) : a.title.localeCompare(b.title)
    );
    setSortedCourses(sorted);
  }, [sortOrder]);

  const toggleSort = () => {
    setSearchParams({ sort: sortOrder === 'asc' ? 'desc' : 'asc' });
  };

  return (
    <div className="courses-container">
      <button onClick={toggleSort}>Sort: {sortOrder.toUpperCase()}</button>
      <ul>
        {sortedCourses.map((course) => (
          <li key={course.id}>
            <Link to={`/courses/${course.id}`} className="course-link">
              {course.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Courses;

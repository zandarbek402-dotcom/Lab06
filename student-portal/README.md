# Student Portal Project

## Overview

This is a student portal application built using React and React Router. It includes multiple pages like Home, Courses, About, and a 404 page for unmatched URLs.

## Features

- Dynamic routing using `createBrowserRouter` and `RouterProvider`.
- Sorting functionality for courses with query parameters.
- A common layout with a navigation bar and footer.

## Project Structure

- `src/`: Contains all the source code files.
  - `Layout.tsx`: The layout component that renders the navbar and footer.
  - `Home.tsx`: The homepage with a welcome message.
  - `Courses.tsx`: List of courses with sorting functionality.
  - `CourseDetail.tsx`: Detailed view of each course.
  - `NotFound.tsx`: 404 page for unmatched routes.

## Running the Project

To run the project, follow these steps:

1. Clone the repository.
2. Install dependencies: `npm install`
3. Start the project: `npm run dev`
4. Navigate to `http://localhost:5173/` to view the application.

## Conclusion

This project demonstrates the use of React Router for multi-page applications, dynamic routing with URL parameters, and sorting with query parameters.

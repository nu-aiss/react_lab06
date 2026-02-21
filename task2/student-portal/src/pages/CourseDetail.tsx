import { useLoaderData, useParams, Link } from "react-router-dom";
import type { Course } from "../data";

type LoaderResult = {
  course: Course;
};

export default function CourseDetail() {
  const { id } = useParams();
  const { course } = useLoaderData() as LoaderResult;

  return (
    <section>
      <h1>{course.title}</h1>
      <p>
        <b>Instructor:</b> {course.instructor}
      </p>
      <p>{course.description}</p>

      <p>
        <i>Route ID parameter:</i> {id}
      </p>

      <Link to="/courses">← Back to Courses</Link>
    </section>
  );
}
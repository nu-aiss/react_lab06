type SimpleCourse = {
    id: number;
    title: string;
  };
  
  const courses: SimpleCourse[] = [
    { id: 1, title: "Web Development Basics" },
    { id: 2, title: "Data Analysis Fundamentals" },
    { id: 3, title: "Project Management Essentials" },
  ];
  
  export default function Courses() {
    return (
      <section>
        <h1>Courses</h1>
        <ul>
          {courses.map((c) => (
            <li key={c.id}>{c.title}</li>
          ))}
        </ul>
      </section>
    );
  }
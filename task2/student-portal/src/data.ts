export interface Course {
    id: number;
    title: string;
    instructor: string;
    description: string;
  }
  
  export const courses: Course[] = [
    {
      id: 1,
      title: "Web Development Basics",
      instructor: "A. Smith",
      description: "HTML, CSS, and JavaScript basics for beginners.",
    },
    {
      id: 2,
      title: "React Fundamentals",
      instructor: "B. Johnson",
      description: "Components, props, state, and routing basics.",
    },
    {
      id: 3,
      title: "Data Analysis Fundamentals",
      instructor: "C. Lee",
      description: "Working with data, charts, and simple insights.",
    },
    {
      id: 4,
      title: "Project Management Essentials",
      instructor: "D. Brown",
      description: "Planning, roles, teamwork, and simple agile ideas.",
    },
  ];
  
  export function getCourseById(id: number): Course | undefined {
    return courses.find((c) => c.id === id);
  }
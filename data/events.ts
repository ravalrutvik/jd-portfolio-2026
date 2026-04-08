export interface Event {
  id: number;
  eventName: string;
  schoolName: string;
  type: "school" | "tuition";
  date: string;
  description: string;
  image: string;
}

export const events: Event[] = [
  {
    id: 1,
    eventName: "Mathematics Workshop 2024",
    schoolName: "Local High School",
    type: "school",
    date: "2024-01-20",
    description: "Interactive workshop covering advanced mathematics concepts for high school students.",
    image: "/ganesh-a.jpeg",
  },
  {
    id: 2,
    eventName: "Statistics Seminar",
    schoolName: "Private Tuition Center",
    type: "tuition",
    date: "2024-01-15",
    description: "Comprehensive seminar on statistical analysis and data interpretation techniques.",
    image: "/ganesh-a.jpeg",
  },
  {
    id: 3,
    eventName: "Economics Quiz Competition",
    schoolName: "Local High School",
    type: "school",
    date: "2024-01-10",
    description: "Annual economics quiz competition to test students' knowledge and understanding.",
    image: "/ganesh-a.jpeg",
  },
  {
    id: 4,
    eventName: "B.A. Study Group Session",
    schoolName: "Private Tuition Center",
    type: "tuition",
    date: "2024-01-05",
    description: "Group study session for B.A. students covering multiple subjects and exam preparation.",
    image: "/ganesh-a.jpeg",
  },
  {
    id: 5,
    eventName: "Mathematics Day Celebration",
    schoolName: "Local High School",
    type: "school",
    date: "2023-12-20",
    description: "Special event celebrating mathematics with interactive activities and competitions.",
    image: "/ganesh-a.jpeg",
  },
  {
    id: 6,
    eventName: "Private Tutoring Workshop",
    schoolName: "Home Tutoring",
    type: "tuition",
    date: "2023-12-15",
    description: "Workshop session for private tutoring students focusing on exam strategies.",
    image: "/ganesh-a.jpeg",
  },
];


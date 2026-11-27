export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  location: string;
  years: string;
  status: string;
  details: string[];
}

export const educationData: EducationItem = {
  degree: "B.Tech in Computer Science and Engineering",
  specialization: "Artificial Intelligence & Machine Learning",
  institution: "VIT Bhopal University",
  location: "Bhopal, India",
  years: "2023 – 2027",
  status: "Currently Pursuing (Undergraduate)",
  details: [
    "Combining technical analytical thinking in AI/ML with high-taste visual storytelling and digital media creation.",
    "Serving as Media Team Lead for UX Club, coordinating institutional creatives, social engagement, and team production.",
  ],
};
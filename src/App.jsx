import React from 'react'
import './App.css'
const courses = [
  {
    id: 1,
    title: "Full Stack Development",
    duration: "6 months",
    modules: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
  },
  {
    id: 2,
    title: "Digital Marketing",
    duration: "3 months",
    modules: ["SEO", "Content Marketing", "Social Media Ads"],
  },
  {
    id: 3,
    title: "UI/UX Design",
    duration: "4 months",
    modules: ["Figma", "Wireframing", "Prototyping"],
  },
];

function App() {
  return (
  <>
<div>
  {courses.map((course) => (<p key = {course.id}>Hi i am  Firdausi and i am currently learning {course.title} for {course.duration} which entails {course.modules.join(" ,")}</p>))}
  
</div>
</>
);

}


export default App
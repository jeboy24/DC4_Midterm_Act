import StudentCard from '/.StudentCard.jsx'
function CourseCard() {
  const sched = "6:00 PM";
  return (
    <div>
      <h2>Course</h2>
      <p>{sched} React Fundamentals with Laravel as Backend</p>
      <StudentCard
      name = "ASur"
      age = {20}
      course = "bsit" />
      <StudentCard 
      name = "asur"
      age = {300}
      course = "ASUR"/>
    </div>
  );
}
export default CourseCard;
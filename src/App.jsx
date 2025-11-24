import './App.css'
import { Courses } from './components/Courses.jsx';
import { useState } from 'react';

 function App({courseList, addCourses}){

  // add the imported arrays into state for updating
  const [courses, setCourses] = useState(courseList);
  const [availableCourses, setAvailableCourses] = useState(addCourses)


  // create a variable for the course selected
  const [selectedValue, setSelectedValue] = useState("");

  // create variables for the active and completed courses
  const activeCourses = courses.filter(course => !course.completed);
  const completedCourses = courses.filter(course => course.completed);

  // update UI with the active courses
  const classes = activeCourses.map(course => {

    return (
    <Courses
    key={course.id} 
    id={course.id}
    name={course.name}
    onComplete={handleComplete}
    onDelete={handleDelete}
    />
    )
  })

  // update UI with the completed courses

  // dropdown options of the available courses
  const moreCourses = availableCourses.map(course => {

    return (
    <option key={course.id} value={course.id}>
      {course.name}
    </option>
    )
  });

  function updateCourses() {
    const courseToAdd = availableCourses.find(course => course.id === selectedValue);
    if(!courseToAdd){return};

    // add the coursetoAdd to the course array
    setCourses(courses => [...courses, courseToAdd])

    // updae eh availableCourse without the courseToAdd
    setAvailableCourses(prev => {
      return (
      prev.filter(course => course.id !== selectedValue)
      )
    })

    // update the selectedValue
    setSelectedValue("")
  }

  // function to handle completed courses by updating complete boolean
  function handleComplete(id) {
    setCourses(prev => {
      return(
      prev.map(course => {
        return (
        course.id === id ? ( {...course, completed: true} ) 
        : (course)
        )

      }))
    }
  )
  }


  // function to handle delted courses
  function handleDelete(id) {
    setCourses(prev => prev.filter(course => course.id !== id));
  }

//  update UI with completed course 
  const completedCoursesUpdate = completedCourses.map(course => (
          <p key={course.id}>{course.name}</p>
        ))


 return (
    <div className="container">
      <div>
        <h1 className="course-heading">
          You have {activeCourses.length} CCSF courses in your agenda
        </h1>
      </div>

      <div className="courses">
        Your Courses are:
        {classes}
      </div>

      <div className="completed-courses">
        <h2>
          You have completed a total of {completedCourses.length} courses
        </h2>
        {completedCoursesUpdate}
      </div>

      <div className="additiona-courses">
        <h2>Choose a course to add</h2>

        <label>Additional Courses</label>
        <select
          value={selectedValue}
          name="more-courses"
          id="more-courses"
          onChange={(e) => setSelectedValue(e.target.value)}
        >
          <option value="" disabled>Select one</option>
          {moreCourses}
        </select>

        <button onClick={updateCourses}>ADD Course</button>
      </div>
    </div>
  )
}


export default App
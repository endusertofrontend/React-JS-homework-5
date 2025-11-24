import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'




  const courseList = [
                {id: "1", name: "CNIT 103 - Hardware", completed: false }, 
                {id: "2", name: "CNIT 131 - Internet & Intro to HTML, CSS", completed: false },
                {id: "3", name: "CNIT 106 - Introduction to Networks", completed: false },
                {id: "4", name: "CNIT 122 - Network Security", completed: false }
  ]

  const addCourses = [{id: "5", name: "CNIT 132 - Intermediate HTML & CSS", completed: false},
                      {id: "6", name: "CNIT 133 - JavaScript, jQuery", completed: false}, 
                      {id: "7", name: "CNIT 132A - Advanced HTML & CSS", completed: false}, 
                      {id: "8", name: "CNIT 133A - JavaScript Libraries/ Frameworks", completed: false}, 
                      {id: "9", name: "CNIT 133M - Mobile Web Dev with HTML, CSS, JS", completed: false}, 
                      {id: "10", name: "CNIT 131A - XML & JSON", completed: false}
  ]

createRoot(document.getElementById('root')).render(

  <StrictMode>
    <App courseList={courseList} addCourses={addCourses}/>
  </StrictMode>,
)

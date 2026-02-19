import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
<<<<<<< HEAD
<<<<<<< HEAD
import Course from "./Course";


function App() {
  const [courseList , setCourseList] = useState([]);
  const [newCourse , setNewCourse]=  useState("");

  const handelChange = (event)=>{
    setNewCourse(event.target.value)
  }

  const addCourse = ()=>{
    const course = {
      id : courseList.length === 0 ? 1 : courseList[courseList.length -1].id + 1,
      courseName :newCourse,
      isCompleted:false
    }
    const newCourseList = [...courseList , course]
    setCourseList(newCourseList)
    console.log(courseList)
  }

  const deleteCourse=(courseId)=>{
    //const newCourseList = courseList.filter((course)=>{
      //if (course === courseId) return false
      //else return true
    setCourseList(courseList.filter((course)=> courseId !== course.id))
    //})
    //setCourseList(newCourseList)
  }

  const completeCourse = (courseId)=>{
    const newCourseList = courseList.map((course)=>{
      if (course.id = courseId) return{...course,isCompleted : !course.isCompleted}
      else return course
    })
    setCourseList(newCourseList)
  }


  return (
    <div className="App">
      <div className="add-course">
        <input type="text" onChange={handelChange}></input>
        <button onClick={addCourse}>add course</button>
      </div>

      <div className="list">
        {courseList.map((course , index)=>{
          return (
           <Course key={index} course={course} 
           deleteCourse={deleteCourse}
           completeCourse={completeCourse}
           />
        )
        })}
      </div>
    </div>
  );
}

export default App;
=======
=======
>>>>>>> 975ec69852b701db45960c33a283519fa157ffd8

function App() {
  const [count , setCount] = useState(0)

  const increase=()=>{
    setCount(count+1)
  }

  const decrease=()=>{
    setCount(count-1)
  }

  const change=()=>{
    setCount(0)
  }

  return (
    <div className="App">
      <button onClick={increase}>increase count</button>
      <button onClick={decrease}>decrease count</button>
      <button onClick={change}>set to 0</button>
      <h1>{count}</h1>
    </div>

  );
  
}

export default App;


<<<<<<< HEAD
>>>>>>> d4f6a09ddd5a735ff0bc4ee945a87739aacab737
=======
>>>>>>> 975ec69852b701db45960c33a283519fa157ffd8

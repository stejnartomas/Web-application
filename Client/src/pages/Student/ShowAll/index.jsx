import { Link } from "react-router-dom"
import { getStudents } from "../../../models/Student"
import { useState, useEffect } from "react"
import StudentLink from "./StudentLink";


export default function StudentShowAll() {
  const [students, setStudents] = useState();
  const [isLoaded, setLoaded] = useState(false);

  const load = async () => {
  const data = await getStudents();
  if (data.status === 500) return setLoaded(null);
  if (data.status === 200) {

    setStudents(data.payload);
    setLoaded(true);
    }
  }

  useEffect(() => {
    load();
  }, []);

  if (isLoaded === null) {
    return (
    <p>Students not loaded</p>
    )
  }

  if (!isLoaded)  {
      return (
      <p>Students not loaded</p>
      
    )
  }

  return (
    <>
        <h1>Student show all</h1>
        {
          students.map((student, index) => (
           <StudentLink key={index} {...student}/>
          ))
        
          
          
          
        }
        <Link to={"/"}>
            <button>
                Home
            </button>
        </Link>
    </>
  )
}

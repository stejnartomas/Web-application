import { Link } from "react-router-dom"
import { getDogs } from "../../../models/Dog"
import { useState, useEffect } from "react"
import DogLink from "./DogLink";


export default function DogShowAll() {
  const [dogs, setCats] = useState();
  const [isLoaded, setLoaded] = useState(false);

  const load = async () => {
  const data = await getDogs();
  if (data.status === 500) return setLoaded(null);
  if (data.status === 200) {

    setCats(data.payload);
    setLoaded(true);
    }
  }

  useEffect(() => {
    load();
  }, [])

  if (isLoaded === null) {
    return (
    <p>Dogs not loaded</p>
    )
  }

  if (!isLoaded)  {
      return (
      <p>Dogs not loaded</p>
      
    )
  }

  return (
    <>
        <h1>Dog show all</h1>
        {
          dogs.map((dog, index) => (
           <DogLink key={index} {...dog}/>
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

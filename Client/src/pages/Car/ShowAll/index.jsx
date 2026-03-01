import { Link } from "react-router-dom"
import { getCars } from "../../../models/Car"
import { useState, useEffect } from "react"
import CarLink from "./CarLink";


export default function CatShowAll() {
  const [cars, setCars] = useState();
  const [isLoaded, setLoaded] = useState(false);

  const load = async () => {
  const data = await getCars();
  if (data.status === 500) return setLoaded(null);
  if (data.status === 200) {

    setCars(data.payload);
    setLoaded(true);
    }
  }

  useEffect(() => {
    load();
  }, [])

  if (isLoaded === null) {
    return (
    <p>Cars not loaded</p>
    )
  }

  if (!isLoaded)  {
      return (
      <p>Cars not loaded</p>
      
    )
  }

  return (
    <>
        <h1>Car show all</h1>
        {
          car.map((car, index) => (
           <CarLink key={index} {...cars}/>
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

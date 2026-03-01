import { Link } from "react-router-dom"
import { getCats } from "../../../models/Cat"
import { useState, useEffect } from "react"
import CatLink from "./CatLink";


export default function CatShowAll() {
  const [cats, setCats] = useState();
  const [isLoaded, setLoaded] = useState(false);

  const load = async () => {
  const data = await getCats();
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
    <p>Cats not loaded</p>
    )
  }

  if (!isLoaded)  {
      return (
      <p>Cats not loaded</p>
      
    )
  }

  return (
    <>
        <h1>Cat show all</h1>
        {
          cats.map((cat, index) => (
           <CatLink key={index} {...cat}/>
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

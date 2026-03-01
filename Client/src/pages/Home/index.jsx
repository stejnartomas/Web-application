import { Link } from "react-router-dom"

export default function Home() {
  return (
    <>
        <h1>Domovska stranka</h1>
        <h2>Studenti</h2>
        <Link to={"/student-create"}>
            <button>
                Create student
            </button>
        </Link>
        <Link to={"/student-update/0"}>
            <button>
                Update student
            </button>
        </Link>
        <Link to={"/student/0"}>
            <button>
                Show student
            </button>
        </Link>
        <Link to={"/students"}>
            <button>
                Show students
            </button>
        </Link>


        <Link to={"/cat-create"}>
            <button>
                Create cat
            </button>
        </Link>
        <Link to={"/cat-update/0"}>
            <button>
                Update cat
            </button>
        </Link>
        <Link to={"/cat/0"}>
            <button>
                Show cat
            </button>
        </Link>
        <Link to={"/cats"}>
            <button>
                Show cats
            </button>
        </Link>
        


        <Link to={"/car-create"}>
            <button>
                Create car
            </button>
        </Link>
        <Link to={"/car-update/0"}>
            <button>
                Update car
            </button>
        </Link>
        <Link to={"/car/0"}>
            <button>
                Show car
            </button>
        </Link>
        <Link to={"/cars"}>
            <button>
                Show cars
            </button>
        </Link>

        
    </>
  )
}







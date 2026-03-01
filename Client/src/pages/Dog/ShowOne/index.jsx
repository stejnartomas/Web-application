import { Link } from "react-router-dom"

export default function DogShowOne() {
  return (
    <>
        <h1>Dog show one</h1>
        <Link to={"/"}>
            <button>
                Home
            </button>
        </Link>
    </>
  )
}

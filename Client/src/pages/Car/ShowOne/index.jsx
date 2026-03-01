import { Link } from "react-router-dom"

export default function CarShowOne() {
  return (
    <>
        <h1>Car show one</h1>
        <Link to={"/"}>
            <button>
                Home
            </button>
        </Link>
    </>
  )
}

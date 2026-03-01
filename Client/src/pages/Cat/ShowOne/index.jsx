import { Link } from "react-router-dom"

export default function CatShowOne() {
  return (
    <>
        <h1>Cat show one</h1>
        <Link to={"/"}>
            <button>
                Home
            </button>
        </Link>
    </>
  )
}

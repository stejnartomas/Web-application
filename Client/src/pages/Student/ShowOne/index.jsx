import { Link, useParams, useNavigate } from "react-router-dom";
import { getStudent, deleteStudent } from "../../../models/Student";
import { useState, useEffect } from "react";

export default function StudentShowOne() {
  const { id } = useParams();
  const [student, setStudent] = useState();
  const [isLoaded, setLoaded] = useState(false);
  const [info, setInfo] = useState();
  const [formData, setFormData] = useState();
  const navigate = useNavigate();

  const load = async () => {
    const data = await getStudent(id);
    if (data.status === 500) return setLoaded(null);
    if (data.status === 200) {
      setStudent(data.payload);
      setLoaded(true);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const isAdult = (param) => {
    if (param) return "Adult";
    if (!param) return "Child";
    return "Not defined";
  };
  const handleInput = (e) => {
    setFormData(e.target.value);
  };
  const handleButton = async (e) => {
    e.preventDefault();
    if (formData === student.name) {
      const data = await deleteStudent(id);
      if (data.status === 200) return navigate("/");
      return setInfo("Student was not deleted");
    }
    return setInfo("Wrong input!");
  };

  if (isLoaded === null) {
    return (
      <>
        <p>Student not found</p>
      </>
    );
  }

  if (!isLoaded) {
    return (
      <>
        <p>Student is loading...</p>
      </>
    );
  }
  return (
    <>
      <h1>Student show one</h1>
      <p>Name: {student.name}</p>
      <p>surname: {student.surname}</p>
      <p>isic: {student.isic}</p>
      <p>adult: {isAdult(student.adult)}</p>
      <form>
        <input type="text" placeholder="Enter name" onChange={handleInput} />
        <button onClick={handleButton}>Delete</button>
        <p>{info}</p>
      </form>
      <Link to={`/student-update/${id}`}>
        <button>Update</button>
      </Link>
      <Link to={`/`}>
        <button>Home</button>
      </Link>
    </>
  );
}

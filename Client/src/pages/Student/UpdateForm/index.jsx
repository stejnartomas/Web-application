import { Link, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getStudent, updateStudent } from "../../../models/Student";

export default function StudentUpdateForm() {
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

  const putForm = async () => {
    const data = await updateStudent(id, formData);
    if (data.status === 200) return navigate("/");
    if (data.status === 500) setInfo(data.msg);
  };

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    console.log(formData);
  };

  const handleButton = (e) => {
    e.preventDefault();
    putForm();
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
    <form action="">
      <input
        type="text"
        name="name"
        placeholder="Enter name"
        defaultValue={student.name}
        onChange={(e) => handleInput(e)}
      />
      <input
        type="text"
        name="surname"
        placeholder="Enter surname"
        defaultValue={student.surname}
        onChange={(e) => handleInput(e)}
      />
      <input
        type="number"
        name="isic"
        placeholder="Enter isic number"
        defaultValue={student.isic}
        onChange={(e) => handleInput(e)}
      />
      <label>Home</label>
      <input
        type="checkbox"
        name="adult"
        onChange={(e) => {
          setFormData({ ...formData, adult: e.target.checked });
        }}
      />

      <button onClick={handleButton}>Create Student</button>
    </form>
  );
}

import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { createStudent } from "../../../models/Student";
import StudentLink from "../ShowAll/StudentLink";

export default function StudentCreateForm() {
  const [formData, setFormData] = useState({
    adult: false,
  });

  const [info, setInfo] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  const postForm = async () => {
    const data = await createStudent(formData);
    if (data.status === 201) return navigate("/");
    if (data.status === 500) setInfo(data.msg);
  };
  
  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    console.log(formData);
  };

  const handleButton = (e) => {
    e.preventDefault();
    postForm();
  };

  return (
    <>
      <h1>Student create form</h1>
      <form action="">
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          onChange={(e) => handleInput(e)}
        />
        <input
          type="text"
          name="surname"
          placeholder="Enter surname"
          onChange={(e) => handleInput(e)}
        />
        <input
          type="number"
          name="isic"
          placeholder="Enter isic number"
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
      <p></p>
      <Link to={"/"}>
        <button>Home</button>
      </Link>
    </>
  );
}

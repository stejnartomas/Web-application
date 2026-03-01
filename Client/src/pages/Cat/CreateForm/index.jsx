import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { createCat } from "../../../models/Cat";
import CatLink from "../ShowAll/CatLink";

export default function CatCreateForm() {
  const [formData, setFormData] = useState({
    old: 5,
  });

  const [info, setInfo] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  const postForm = async () => {
    const data = await createCat(formData);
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
      <h1>Cat create form</h1>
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
          name="old"
          placeholder="Enter old"
          onChange={(e) => handleInput(e)}
        />
        <label>Home</label>
        

        <button onClick={handleButton}>Create Cat</button>
      </form>
      <p></p>
      <Link to={"/"}>
        <button>Home</button>
      </Link>
    </>
  );
}

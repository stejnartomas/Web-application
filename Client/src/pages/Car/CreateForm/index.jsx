import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { createCar } from "../../../models/Car";
import CarLink from "../ShowAll/CarLink";

export default function CarCreateForm() {
  const [formData, setFormData] = useState({
    old: 5,
    
  });

  const [info, setInfo] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  const postForm = async () => {
    const data = await createCar(formData);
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
      <h1>Car create form</h1>
      <form action="">
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          onChange={(e) => handleInput(e)}
        />
        <input
          type="text"
          name="model"
          placeholder="Enter model"
          onChange={(e) => handleInput(e)}
        />
        <input
          type="number"
          name="old"
          placeholder="Enter old"
          onChange={(e) => handleInput(e)}
        />
        <label>Home</label>
        

        <button onClick={handleButton}>Create Car</button>
      </form>
      <p></p>
      <Link to={"/"}>
        <button>Home</button>
      </Link>
    </>
  );
}

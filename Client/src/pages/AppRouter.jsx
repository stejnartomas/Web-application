import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import StudentCreateForm from "./Student/CreateForm";
import StudentUpdateForm from "./Student/UpdateForm";
import StudentShowOne from "./Student/ShowOne";
import StudentShowAll from "./Student/ShowAll";
import CatCreateForm from "./Cat/CreateForm";
import CatUpdateForm from "./Cat/UpdateForm";
import CatShowOne from "./Cat/ShowOne";
import CatShowAll from "./Cat/ShowAll";
import DogCreateForm from "./Dog/CreateForm";
import DogUpdateForm from "./Dog/UpdateForm";
import DogShowOne from "./Dog/ShowOne";
import DogShowAll from "./Dog/ShowAll";
import CarCreateForm from "./Car/CreateForm";
import CarUpdateForm from "./Car/UpdateForm";
import CarShowOne from "./Car/ShowOne";
import CarShowAll from "./Car/ShowAll";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/student-create" element={<StudentCreateForm />}/>
                <Route path="/student-update/:id" element={<StudentUpdateForm />}/>
                <Route path="/student/:id" element={<StudentShowOne />}/>
                <Route path="/students" element={<StudentShowAll />}/>
                <Route path="/" element={<Home />}/>
                <Route path="/cat-create" element={<CatCreateForm />}/>
                <Route path="/cat-update/:id" element={<CatUpdateForm />}/>
                <Route path="/cat/:id" element={<CatShowOne />}/>
                <Route path="/cats" element={<CatShowAll />}/>
                <Route path="/" element={<Home />}/>
                <Route path="/dog-create" element={<DogCreateForm />}/>
                <Route path="/dog-update/:id" element={<DogUpdateForm />}/>
                <Route path="/dog/:id" element={<DogShowOne />}/>
                <Route path="/dogs" element={<DogShowAll />}/>
                <Route path="/" element={<Home />}/>
                <Route path="/car-create" element={<CarCreateForm />}/>
                <Route path="/car-update/:id" element={<CarUpdateForm />}/>
                <Route path="/car/:id" element={<CarShowOne />}/>
                <Route path="/cars" element={<CarShowAll />}/>
            </Routes>
        </BrowserRouter>
    )
}




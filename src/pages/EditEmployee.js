import { useEffect, useState }
from "react";

import {
 useNavigate,
 useParams
}
from "react-router-dom";

import {
 FaArrowLeft,
 FaUserEdit
}
from "react-icons/fa";

import {

 getEmployeeById,
 updateEmployee

}
from "../services/EmployeeService";

function EditEmployee() {

 const navigate =
 useNavigate();

 const { id } =
 useParams();

 const [employee,
 setEmployee] =
 useState({

  name: "",
  email: "",
  department: "",
  salary: ""

 });

 useEffect(() => {

   loadEmployee();

 }, []);

 const loadEmployee =
 () => {

 getEmployeeById(id)

 .then((response)=>{

   setEmployee(
    response.data
   );

 })

 .catch((error)=>{
   console.log(error);
 });

 };

 const handleChange =
 (e) => {

 setEmployee({

   ...employee,

   [e.target.name]:
   e.target.value

 });
 };

 const saveEmployee =
 (e) => {

 e.preventDefault();

 updateEmployee(
  id,
  employee
 )

 .then(()=>{

   alert(
    "Employee Updated"
   );

   navigate("/");

 })

 .catch((error)=>{
   console.log(error);
 });

 };

 return (

<div className="container py-5">

<div
className=
"d-flex align-items-center mb-4"
>

<button
className=
"btn btn-light border rounded-pill px-4 me-3"

onClick={() =>
navigate("/")
}
>

<FaArrowLeft
className="me-2"
/>

Back

</button>

<div>

<h2
className=
"fw-bold mb-1"
>

Edit Employee

</h2>

<p className="text-muted">
Update employee profile
</p>

</div>

</div>

<div className="row justify-content-center">

<div className="col-lg-7">

<div
className=
"card border-0 shadow-sm rounded-4 p-4"
>

<div className="text-center mb-4">

<div
className=
"bg-warning text-white rounded-circle d-inline-flex align-items-center justify-content-center"

style={{
 width:"70px",
 height:"70px"
}}
>

<FaUserEdit
size={28}
/>

</div>

<h3
className=
"mt-3 fw-bold"
>

Edit Details

</h3>

</div>

<form
onSubmit={
 saveEmployee
}
>

<div className="mb-4">

<label
className=
"form-label fw-semibold"
>

Full Name

</label>

<input
type="text"
name="name"

className=
"form-control rounded-3 p-3"

value={employee.name}

onChange={
handleChange
}

required
/>

</div>

<div className="mb-4">

<label
className=
"form-label fw-semibold"
>

Email

</label>

<input
type="email"
name="email"

className=
"form-control rounded-3 p-3"

value={employee.email}

onChange={
handleChange
}

required
/>

</div>

<div className="mb-4">

<label
className=
"form-label fw-semibold"
>

Department

</label>

<input
type="text"
name="department"

className=
"form-control rounded-3 p-3"

value={
employee.department
}

onChange={
handleChange
}

required
/>

</div>

<div className="mb-4">

<label
className=
"form-label fw-semibold"
>

Salary

</label>

<input
type="number"
name="salary"

className=
"form-control rounded-3 p-3"

value={
employee.salary
}

onChange={
handleChange
}

required
/>

</div>

<button
type="submit"

className=
"btn btn-warning rounded-pill w-100 py-3 fw-semibold"
>

Update Employee

</button>

</form>

</div>

</div>

</div>

</div>

 );
}

export default EditEmployee;
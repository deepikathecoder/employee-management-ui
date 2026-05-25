import {
 useEffect,
 useState
}
from "react";

import {
 useNavigate
}
from "react-router-dom";

import {

 FaEdit,
 FaTrash,
 FaPlus

}
from "react-icons/fa";

import {

 getEmployees,
 getEmployeeById,
 deleteEmployee
}
from
"../services/EmployeeService";

function EmployeeList() {

 const navigate =
 useNavigate();

 const [employees,
 setEmployees] =
 useState([]);

 useEffect(() => {
   loadEmployees();
 }, []);

 const loadEmployees =
 () => {

  getEmployees()
  .then((response)=>{

   setEmployees(
    response.data
   );

  })
  .catch((error)=>{
   console.log(error);
  });
 };

 const removeEmployee =
 (id) => {

 const confirmDelete =
 window.confirm(
  "Delete employee?"
 );

 if(confirmDelete){

 deleteEmployee(id)

 .then(()=>{

  loadEmployees();

 })

 .catch((error)=>{
  console.log(error);
 });

 }

 };

 return (

<div
className=
"container py-5"
>

<div
className=
"d-flex justify-content-between align-items-center mb-4"
>

<div>

<h2
className=
"fw-bold mb-1"
>

Employees

</h2>

<p
className=
"text-muted"
>

Manage employee records

</p>

</div>

<button
className=
"btn btn-primary rounded-pill px-4"

onClick={() =>
navigate(
"/add-employee"
)
}
>

<FaPlus
className="me-2"
/>

Add Employee

</button>

</div>

<div
className=
"card border-0 shadow-sm rounded-4"
>

<div
className=
"table-responsive"
>

<table
className=
"table align-middle mb-0"
>

<thead
className=
"bg-light"
>

<tr>

<th className="p-4">
ID
</th>

<th>Name</th>

<th>Email</th>

<th>Department</th>

<th>Salary</th>

<th
className=
"text-center"
>
Actions
</th>

</tr>

</thead>

<tbody>

{
employees.length > 0 ?

employees.map((emp)=>(

<tr key={emp.id}>

<td
className=
"p-4 fw-semibold"
>

#{emp.id}

</td>

<td
className=
"fw-semibold"
>

{emp.name}

</td>

<td>
{emp.email}
</td>

<td>

<span
className=
"badge bg-light text-dark border px-3 py-2"
>

{emp.department}

</span>

</td>

<td
className=
"text-success fw-bold"
>

₹ {emp.salary}

</td>

<td
className=
"text-center"
>

<button
className=
"btn btn-light border rounded-circle me-2"

onClick={() =>
navigate(
`/edit-employee/${emp.id}`
)
}
>

<FaEdit />

</button>

<button
className=
"btn btn-danger rounded-circle"

onClick={() =>
removeEmployee(
 emp.id
)
}
>

<FaTrash />

</button>

</td>

</tr>

))

:

<tr>

<td
colSpan="6"
className=
"text-center py-5 text-muted"
>

No Employees Found

</td>

</tr>

}

</tbody>

</table>

</div>

</div>

</div>
 );
}

export default EmployeeList;
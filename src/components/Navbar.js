import {
 FaUsers
}
from "react-icons/fa";

function Navbar() {

 return (

<nav
className=
"navbar navbar-expand-lg bg-white shadow-sm border-bottom py-3"
>

<div className="container">

<div
className=
"d-flex align-items-center"
>

<div
className=
"bg-primary text-white rounded-circle p-2 me-3"
>

<FaUsers size={20} />

</div>

<div>

<h4
className="mb-0 fw-bold"
>

Employee Portal

</h4>

<small
className=
"text-muted"
>

Management Dashboard

</small>

</div>

</div>

</div>

</nav>

 );
}

export default Navbar;
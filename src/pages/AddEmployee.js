import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaUserPlus } from "react-icons/fa";
import axios from "axios";

function AddEmployee() {

  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: "",
    salary: ""
  });

  const handleChange = (e) => {

    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const saveEmployee = (e) => {

    e.preventDefault();

    axios.post(
      "http://localhost:8080/api/employees",
      employee
    )
    .then(() => {

      navigate("/");
    })

    .catch((error) => {
      console.log(error);
      alert("Failed to save employee");
    });
  };

  return (

    <div className="container py-5">

      <div className="d-flex align-items-center mb-4">

        <button
          className=
          "btn btn-light border rounded-pill px-4 me-3"

          onClick={() =>
            navigate("/")
          }
        >
          <FaArrowLeft className="me-2" />
          Back
        </button>

        <div>

          <h2 className="fw-bold mb-1">
            Add Employee
          </h2>

          <p className="text-muted mb-0">
            Create a new employee profile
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
                "bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                style={{
                  width: "70px",
                  height: "70px"
                }}
              >
                <FaUserPlus size={28} />
              </div>

              <h3 className="mt-3 fw-bold">
                Employee Details
              </h3>

            </div>

            <form onSubmit={saveEmployee}>

              <div className="mb-4">

                <label className="form-label fw-semibold">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  className=
                  "form-control rounded-3 p-3"

                  placeholder=
                  "Enter employee name"

                  value={employee.name}

                  onChange={handleChange}

                  required
                />

              </div>

              <div className="mb-4">

                <label className="form-label fw-semibold">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  className=
                  "form-control rounded-3 p-3"

                  placeholder=
                  "Enter employee email"

                  value={employee.email}

                  onChange={handleChange}

                  required
                />

              </div>

              <div className="mb-4">

                <label className="form-label fw-semibold">
                  Department
                </label>

                <input
                  type="text"
                  name="department"
                  className=
                  "form-control rounded-3 p-3"

                  placeholder=
                  "Enter department"

                  value={employee.department}

                  onChange={handleChange}

                  required
                />

              </div>

              <div className="mb-4">

                <label className="form-label fw-semibold">
                  Salary
                </label>

                <input
                  type="number"
                  name="salary"
                  className=
                  "form-control rounded-3 p-3"

                  placeholder=
                  "Enter salary"

                  value={employee.salary}

                  onChange={handleChange}

                  required
                />

              </div>

              <div className="d-grid">

                <button
                  type="submit"

                  className=
                  "btn btn-primary rounded-pill py-3 fw-semibold"
                >
                  Save Employee
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddEmployee;
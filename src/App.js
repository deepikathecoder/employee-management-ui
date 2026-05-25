import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar
from "./components/Navbar";

import EditEmployee
from "./pages/EditEmployee";

import EmployeeList
from "./pages/EmployeeList";

import AddEmployee
from "./pages/AddEmployee";

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <EmployeeList />
          }
        />

        <Route
          path="/add-employee"
          element={
            <AddEmployee />
          }
        />

        <Route
 path="/edit-employee/:id"
 element={<EditEmployee />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;
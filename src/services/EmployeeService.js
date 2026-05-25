import axios from "axios";

const BASE_URL =
"http://localhost:8080/api/employees";

export const getEmployees = () =>
axios.get(BASE_URL);

export const getEmployeeById = (id) =>
axios.get(`${BASE_URL}/${id}`);

export const deleteEmployee = (id) =>
axios.delete(`${BASE_URL}/${id}`);

export const updateEmployee = (id, employee) =>
axios.patch(`${BASE_URL}/${id}`, employee);
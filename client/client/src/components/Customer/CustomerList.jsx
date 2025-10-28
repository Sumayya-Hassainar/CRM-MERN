import React, { useEffect, useState } from "react";
import { fetchCustomers, deleteCustomer } from "../../services/api";
import CustomerForm from "./CustomerForm";

function CustomerList() {
  const [list, setList] = useState([]);
  const [edit, setEdit] = useState(null);

  // Fetch all customers
  const getAll = async () => {
    const res = await fetchCustomers();
    setList(res.data);
  };

  // Delete customer
  const remove = async (id) => {
    await deleteCustomer(id);
    getAll();
  };

  useEffect(() => {
    getAll();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Customer Form */}
      <CustomerForm fetchAll={getAll} current={edit} />

      {/* Customer Card Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {list.map((c) => (
          <div
            key={c._id}
            className="border bg-white rounded-lg shadow p-4 hover:shadow-md transition"
          >
            {/* Name */}
            <h3 className="font-bold text-lg">{c.name}</h3>

            {/* Email */}
            <p className="text-gray-500">{c.email}</p>

            {/* Company */}
            <p className="text-sm mt-1 bg-blue-100 text-blue-700 px-2 inline-block rounded">
              {c.company}
            </p>

            {/* Action Buttons */}
            <div className="mt-4 space-x-2">
              <button
                className="bg-yellow-400 px-3 py-1 rounded"
                onClick={() => setEdit(c)}
              >
                Edit
              </button>

              <button
                className="bg-red-500 text-white px-3 py-1 rounded"
                onClick={() => remove(c._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomerList;

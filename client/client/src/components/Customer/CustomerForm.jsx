import React, { useState, useEffect } from "react";
import { createCustomer, updateCustomer } from "../../services/api";

function CustomerForm({ fetchAll, current }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Fill form when editing
  useEffect(() => {
    if (current) {
      setForm(current);
    }
  }, [current]);

  // Input change
  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear error while typing
  };

  // Validation rules
  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    } else if (form.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    if (!form.company.trim()) {
      newErrors.company = "Company name is required";
    } else if (form.company.length < 2) {
      newErrors.company = "Company must be at least 2 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit handler
  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      if (current) {
        await updateCustomer(current._id, form);
      } else {
        await createCustomer(form);
      }

      fetchAll();

      // Reset form after adding new customer
      if (!current) {
        setForm({ name: "", email: "", phone: "", company: "" });
      }

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3 border p-4 mb-4 rounded shadow">
      <h3 className="text-lg font-bold">
        {current ? "Update Customer" : "Add New Customer"}
      </h3>

      {/* NAME */}
      <input
        name="name"
        placeholder="Full Name"
        onChange={change}
        value={form.name}
        className="border p-2 w-full rounded focus:outline-none focus:ring"
      />
      {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

      {/* EMAIL */}
      <input
        name="email"
        placeholder="Email"
        onChange={change}
        value={form.email}
        className="border p-2 w-full rounded focus:outline-none focus:ring"
      />
      {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

      {/* PHONE */}
      <input
        name="phone"
        placeholder="Phone"
        onChange={change}
        value={form.phone}
        className="border p-2 w-full rounded focus:outline-none focus:ring"
      />
      {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

      {/* COMPANY */}
      <input
        name="company"
        placeholder="Company"
        onChange={change}
        value={form.company}
        className="border p-2 w-full rounded focus:outline-none focus:ring"
      />
      {errors.company && <p className="text-red-500 text-sm">{errors.company}</p>}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full p-2 rounded text-white ${
          loading ? "bg-gray-500" : "bg-indigo-600 hover:bg-indigo-700"
        }`}
      >
        {loading ? "Saving..." : current ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default CustomerForm;

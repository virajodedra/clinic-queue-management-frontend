import { useState } from "react";
import { createAdminUser } from "../services/api";

function AddUser() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
    phone: "",
    createdUser: null,
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      phone: formData.phone,
    };

    const newUser = await createAdminUser(payload);

    setFormData({
      name: "",
      email: "",
      password: "",
      role: "patient",
      phone: "",
      createdUser: newUser,
    });
    setMessage("User created successfully");
  };

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Add User</h1>

      <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
        <div>
          <label className="mb-1 block text-sm text-gray-700">Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            placeholder="Enter name"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            placeholder="Enter email"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            placeholder="Enter password"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-gray-700">Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="patient">patient</option>
            <option value="doctor">doctor</option>
            <option value="receptionist">recepteionist</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm text-gray-700">Phone</label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            placeholder="Enter phone"
          />
        </div>

        <button
          type="submit"
          className="rounded-md bg-gray-900 px-4 py-2 text-sm text-white"
        >
          Create User
        </button>
      </form>

      {message && (
        <p className="mt-4 text-sm text-green-400 :: !!">{message}</p>
      )}

      {formData.createdUser && (
        <div className="mt-4 rounded-md border border-gray-200 bg-white p-4 text-sm text-gray-700">
          <p>
            <span className="font-semibold">Name:</span>
            {"    "}
            {formData.createdUser.name}
          </p>
          <p>
            <span className="font-semibold">Email:</span>
            {"   "}
            {formData.createdUser.email}
          </p>
          <p>
            <span className="font-semibold">Role:</span>
            {"   "}
            {formData.createdUser.role}
          </p>
          <p>
            <span className="font-semibold">Phone:</span>
            {"   "}
            {formData.createdUser.phone || "-"}
          </p>
        </div>
      )}
    </div>
  );
}

export default AddUser;

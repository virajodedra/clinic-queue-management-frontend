import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import MyClinics from "../pages/MyClinics";
import Users from "../pages/Users";
import AddUser from "../pages/AddUser";

const menuItems = ["Dashboard", "My Clinic", "Users", "Add User"];

function Layout() {
  const [activePage, setActivePage] = useState("Dashboard");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="h-screen bg-gray-100 text-gray-800">
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="flex items-center">
          <div className="mr-8">
            <h2 className="m-0 text-xl">{user?.clinicName || "Admin"}</h2>
            <span className="mt-1 px-4 py-1 text-sm rounded-2xl text-blue-400 bg-white border border-blue-100">
              {user?.role?.toUpperCase()}
            </span>
          </div>

          <nav className="ml-auto flex items-center gap-4">
            {menuItems.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setActivePage(item)}
                className={`rounded-md px-3 py-2 text-sm ${
                  activePage === item
                    ? "bg-gray-900 text-white"
                    : "bg-transparent text-gray-900 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              navigate("/login", { replace: true });
            }}
            className="ml-8 rounded-md border border-gray-300 bg-pink-200 px-3 py-2 text-sm text-black hover:bg-red-400 hover:text-white"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="p-6">
        <section className="min-h-72 rounded-lg border border-gray-200 bg-white p-5">
          {activePage === "Dashboard" ? (
            <Outlet context={{ user }} />
          ) : activePage === "My Clinic" ? (
            <MyClinics />
          ) : activePage === "Users" ? (
            <Users />
          ) : activePage === "Add User" ? (
            <AddUser />
          ) : (
            <>
              <h3 className="mt-0">{activePage}</h3>
              <p className="leading-relaxed text-gray-600">No data yet.</p>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default Layout;

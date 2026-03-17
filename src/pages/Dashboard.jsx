function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-gray-900">Dashboard</h1>
      <p className="text-lg text-gray-700">
        Welcome, <span className="font-bold">{user?.name || "User"}</span>!
      </p>
      <p className="mt-2 text-sm text-gray-600">
        Role: {user?.role ? user.role.toUpperCase() : "-"}
      </p>
    </div>
  );
}

export default Dashboard;

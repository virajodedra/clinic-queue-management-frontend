import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getQueueByDate } from "../services/api";

function ReceptionistPanel() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [activePage, setActivePage] = useState("Dashboard");
  const [queueDate, setQueueDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [queueRows, setQueueRows] = useState([]);
  const [message, setMessage] = useState("");

  const menuItems = ["Dashboard", "Queue Manage"];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const handleLoadQueue = async () => {
    setMessage("");
    try {
      const data = await getQueueByDate(queueDate);
      setQueueRows(data);
    } catch (error) {
      console.error("Load queue error:", error);
      setQueueRows([]);
      setMessage("Could not load queue");
    }
  };

  const renderDashboard = () => {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-5">
        <h2 className="text-xl font-semibold text-gray-900">Dashboard</h2>
        <p className="mt-2 text-sm text-gray-600">
          Welcome {user?.name || "Receptionist"}
        </p>

        <div className="mt-5 rounded-lg border border-gray-200 bg-gray-50 p-4">
          <p className="text-sm font-semibold text-gray-700">Quick Action</p>
          <button
            type="button"
            onClick={() => setActivePage("Queue Manage")}
            className="mt-3 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm hover:bg-gray-100"
          >
            Open Queue Manage
          </button>
        </div>
      </div>
    );
  };

  const renderQueueManage = () => {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-5">
        <h2 className="text-xl font-semibold text-gray-900">Queue Manage</h2>

        <div className="mt-4 flex flex-wrap items-end gap-3">
          <div>
            <label className="mb-1 block text-sm text-gray-700">Date</label>
            <input
              type="date"
              value={queueDate}
              onChange={(e) => setQueueDate(e.target.value)}
              className="rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="button"
            onClick={handleLoadQueue}
            className="rounded-md bg-gray-900 px-4 py-2 text-sm text-white"
          >
            Load Queue
          </button>
        </div>

        {message && <p className="mt-3 text-sm text-gray-700">{message}</p>}

        {queueRows.length === 0 ? (
          <p className="mt-4 text-sm text-gray-600">No queue entries found</p>
        ) : (
          <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-5 py-3 font-semibold">Token</th>
                  <th className="px-5 py-3 font-semibold">Patient Name</th>
                  <th className="px-5 py-3 font-semibold">Phone</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {queueRows.map((item, index) => (
                  <tr
                    key={item.id || index}
                    className="border-t border-gray-100"
                  >
                    <td className="px-5 py-3">{item.tokenNumber ?? "-"}</td>
                    <td className="px-5 py-3">
                      {item.appointment?.patient?.name || "-"}
                    </td>
                    <td className="px-5 py-3">
                      {item.appointment?.patient?.phone || "-"}
                    </td>
                    <td className="px-5 py-3">
                      <span className="inline-block rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-gray-600">
                        {item.status ? item.status.toUpperCase() : "-"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="flex items-center">
          <div className="mr-8">
            <h2 className="m-0 text-xl">{user?.name || "Receptionist"}</h2>
            <span className="mt-1 rounded-2xl border border-blue-100 bg-white px-4 py-1 text-sm text-blue-400">
              {user?.role?.toUpperCase() || "RECEPTIONIST"}
            </span>
          </div>

          <nav className="ml-auto flex items-center gap-3">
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
            onClick={handleLogout}
            className="ml-6 rounded-md border border-gray-300 bg-pink-200 px-3 py-2 text-sm text-black hover:bg-red-400 hover:text-white"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="p-6">
        <div className="rounded-lg border border-gray-400 bg-white p-5">
          {activePage === "Dashboard" ? renderDashboard() : renderQueueManage()}
        </div>
      </div>
    </div>
  );
}

export default ReceptionistPanel;

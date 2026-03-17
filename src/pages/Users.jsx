import { useEffect, useState } from "react";
import { getAdminUsers } from "../services/api";
import { Users as UsersIcon } from "lucide-react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getAdminUsers().then((data) => {
      setUsers(data);
      console.log("Users data:", data);
    });
  }, []);

  return (
    <div className="p-6">
      <div className="flex items-center gap-3">
        <UsersIcon size={20} className="text-blue-500" />
        <span className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700">
          Total Users : {users.length}
        </span>
      </div>

      {users.length === 0 && (
        <p className="mt-4 text-gray-600">No usears found</p>
      )}

      {users.length > 0 && (
        <div className="mt-6 overflow-hidden rounded-lg border border-gray-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">Role</th>
                <th className="px-5 py-3 font-semibold">Phone</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {users.map((item, index) => (
                <tr
                  key={item.id || item._id || index}
                  className="border-t border-gray-100"
                >
                  <td className="px-5 py-3">{item.name || "-"}</td>
                  <td className="px-5 py-3">{item.email || "-"}</td>
                  <td className="px-5 py-3">
                    <span className="inline-block rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-gray-600 hover:bg-red-200 hover:text-red-900">
                      {item.role ? item.role.toUpperCase() : "-"}
                    </span>
                  </td>
                  <td className="px-5 py-3">{item.phone || "-"}</td>
                  <td className="px-5 py-3">{item.status || "Active"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Users;

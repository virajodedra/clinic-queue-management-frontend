import { useState, useEffect } from "react";
import api from "../services/api";
import { Users, ClipboardClock } from "lucide-react";

function MyClinics() {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchClinics();
  }, []);

  const fetchClinics = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await api.get("/admin/clinic", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("Clinics:", response.data);
      setClinics([response.data]);
      setError(null);
    } catch (err) {
      console.error("Error:", err);
      setError("Failed to load clinics");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900">My Clinics</h1>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900">My Clinics</h1>
        <p className="mt-4 text-red-600">{error}</p>
      </div>
    );
  }

  if (clinics.length === 0) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900">My Clinics</h1>
        <p className="mt-4 text-gray-600">No clinics found</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900">My Clinics</h1>

      <div className="mt-6 space-y-4">
        {clinics.map((clinic, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-300 bg-white p-6"
          >
            <h2 className="mb-3 text-xl font-bold text-gray-900">
              {clinic.name}
            </h2>

            <div className="mb-3">
              <p className="text-sm font-medium text-gray-700">
                Clinic code: <span className="font-normal">{clinic.code}</span>
              </p>
            </div>

            <p className="mb-4 text-sm text-gray-600">
              Share this code with patients, doctors, and receptionists so they
              can register and join your clinic.
            </p>

            <div className="mb-3 flex items-center gap-4 text-sm text-gray-700">
              <div className="flex items-center gap-1">
                <Users size={16} color="lightblue" />
                <span>Users : {clinic.userCount}</span>
              </div>
              <span>{" | "}</span>
              <div className="flex items-center gap-1">
                <ClipboardClock size={16} color="pink" />
                <span>Appointments : {clinic.appointmentCount}</span>
              </div>
            </div>

            {clinic.createdAt && (
              <div className="text-sm text-gray-600">
                Created on: {new Date(clinic.createdAt).toLocaleDateString()}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyClinics;

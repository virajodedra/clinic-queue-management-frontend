import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";
import {
  createPatientAppointment,
  getMyAppointments,
  getMyPrescriptions,
  getMyReports,
  getAppointmentById,
} from "../services/api";

function PatientPanel() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [activePage, setActivePage] = useState("Dashboard");
  const [appointmentForm, setAppointmentForm] = useState({
    appointmentDate: "",
    timeSlot: "",
  });
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookedAppointment, setBookedAppointment] = useState(null);
  const [myAppointments, setMyAppointments] = useState([]);
  const [myPrescriptions, setMyPrescriptions] = useState([]);
  const [myReports, setMyReports] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [appointmentDetailLoading, setAppointmentDetailLoading] =
    useState(false);

  const menuItems = [
    "Dashboard",
    "Book Appointments",
    "My Appointments",
    "My Prescriptions",
    "My Reports",
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const handleAppointmentChange = (e) => {
    const { name, value } = e.target;
    setAppointmentForm({ ...appointmentForm, [name]: value });
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setBookingMessage("");

    try {
      const response = await createPatientAppointment(appointmentForm);
      setBookedAppointment(response);
      setBookingMessage("Appontiment booked successfully");
      setAppointmentForm({ appointmentDate: "", timeSlot: "" });
    } catch (error) {
      setBookedAppointment(null);
      console.error("Booking error:", error);
      setBookingMessage("Could not book appointment");
    }
  };

  const handleLoadMyAppointments = async () => {
    try {
      const data = await getMyAppointments();
      setMyAppointments(data);
      console.log("My Appointments:", data);
    } catch (error) {
      console.error("My appointments error:", error);
      setMyAppointments([]);
    }
  };

  const handleLoadMyPrescriptions = async () => {
    try {
      const data = await getMyPrescriptions();
      setMyPrescriptions(data);
    } catch (error) {
      console.error("My prescriptions error:", error);
      setMyPrescriptions([]);
    }
  };

  const handleLoadMyReports = async () => {
    try {
      const data = await getMyReports();
      setMyReports(data);
    } catch (error) {
      console.error("My reports error:", error);
      setMyReports([]);
    }
  };

  const handleViewAppointmentDetails = async (id) => {
    setSelectedAppointment(null);
    setAppointmentDetailLoading(true);
    setActivePage("Appointment Details");
    try {
      const data = await getAppointmentById(id);
      setSelectedAppointment(data);
    } catch (error) {
      console.error("Appointment detail error:", error);
    }
    setAppointmentDetailLoading(false);
  };

  const renderDashboard = () => {
    return (
      <div>
        {/* <h2 className="mb-5 text-2xl font-bold text-gray-900">
          Patient Dashboard
        </h2> */}

        <Dashboard />

        <div className="mt-6 rounded-lg border border-gray-200 bg-white p-5">
          <p className="mb-3 text-sm font-semibold text-gray-700">
            Quick Actions
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActivePage("Book Appointments")}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm hover:bg-gray-100"
            >
              Book Appointment
            </button>
            <button
              type="button"
              onClick={() => setActivePage("My Appointments")}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm hover:bg-gray-100"
            >
              My Appointments
            </button>
            <button
              type="button"
              onClick={() => setActivePage("My Prescriptions")}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm hover:bg-gray-100"
            >
              My Prescriptions
            </button>
            <button
              type="button"
              onClick={() => setActivePage("My Reports")}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm hover:bg-gray-100"
            >
              My Reports
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    if (activePage === "Dashboard") {
      return renderDashboard();
    }

    if (activePage === "Book Appointments") {
      return (
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <h2 className="text-xl font-semibold text-gray-900">
            Book Appointment
          </h2>

          <form
            onSubmit={handleBookAppointment}
            className="mt-4 max-w-lg space-y-4"
          >
            <div>
              <label className="mb-1 block text-sm text-gray-700">
                Appointment Date
              </label>
              <input
                type="date"
                name="appointmentDate"
                value={appointmentForm.appointmentDate}
                onChange={handleAppointmentChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm text-gray-700">
                Time Slot
              </label>
              <input
                type="text"
                name="timeSlot"
                value={appointmentForm.timeSlot}
                onChange={handleAppointmentChange}
                placeholder="Example: 10:00 AM - 10:15 AM"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                required
              />
            </div>

            <button
              type="submit"
              className="rounded-md bg-gray-900 px-4 py-2 text-sm text-white"
            >
              Book Now
            </button>
          </form>

          {bookingMessage && (
            <p className="mt-4 text-sm text-gray-700">{bookingMessage}</p>
          )}

          {bookedAppointment && (
            <div className="mt-4 rounded-md border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700">
              <p>
                <span className="font-semibold">Date:</span>{" "}
                {bookedAppointment.appointmentDate}
              </p>
              <p>
                <span className="font-semibold">Time:</span>{" "}
                {bookedAppointment.timeSlot}
              </p>
              <p>
                <span className="font-semibold">Status:</span>{" "}
                {bookedAppointment.status}
              </p>
              <p>
                <span className="font-semibold">Token Number:</span>{" "}
                {bookedAppointment.queueEntry?.tokenNumber}
              </p>
            </div>
          )}
        </div>
      );
    }

    if (activePage === "My Appointments") {
      return (
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              My Appointments
            </h2>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700">
              Total: {myAppointments.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedAppointment(null);
              handleLoadMyAppointments();
            }}
            className="mt-4 rounded-md bg-gray-900 px-4 py-2 text-sm text-white"
          >
            Load My Appointments
          </button>

          {myAppointments.length === 0 ? (
            <p className="mt-4 text-sm text-gray-600">No appointments found</p>
          ) : (
            <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-700">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Date</th>
                    <th className="px-5 py-3 font-semibold">Time Slot</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">Token #</th>
                    <th className="px-5 py-3 font-semibold">Queue Status</th>
                    <th className="px-5 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  {myAppointments.map((item, index) => (
                    <tr
                      key={item.id || index}
                      className="border-t border-gray-100"
                    >
                      <td className="px-5 py-3">
                        {item.appointmentDate
                          ? new Date(item.appointmentDate).toLocaleDateString()
                          : "-"}
                      </td>
                      <td className="px-5 py-3">{item.timeSlot || "-"}</td>
                      <td className="px-5 py-3">
                        <span className="inline-block rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-gray-600 hover:bg-red-200 hover:text-red-900">
                          {item.status ? item.status.toUpperCase() : "-"}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        {item.queueEntry?.tokenNumber ?? "-"}
                      </td>
                      <td className="px-5 py-3">
                        {item.queueEntry?.status
                          ? item.queueEntry.status.toUpperCase()
                          : "-"}
                      </td>
                      <td className="px-5 py-3">
                        <button
                          type="button"
                          onClick={() => handleViewAppointmentDetails(item.id)}
                          className="rounded-md border border-gray-300 bg-white px-3 py-1 text-xs hover:bg-gray-100"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      );
    }

    // ── Appointment Details "page" ────────────────────────────────────────────
    if (activePage === "Appointment Details") {
      return (
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          {/* Back button */}
          <button
            type="button"
            onClick={() => setActivePage("My Appointments")}
            className="mb-5 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm hover:bg-gray-100"
          >
            ← Back to My Appointments
          </button>

          <h2 className="text-xl font-semibold text-gray-900">
            Appointment Details
          </h2>

          {/* Loading */}
          {appointmentDetailLoading && (
            <p className="mt-4 text-sm text-gray-500">Loading details...</p>
          )}

          {/* Cards shown after data is loaded */}
          {!appointmentDetailLoading && selectedAppointment && (
            <div className="mt-5 space-y-4">
              {/* Appointment Info Card */}
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700">
                <p className="mb-3 font-semibold text-gray-900">
                  Appointment Info
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <p>
                    <span className="font-semibold">Date:</span>{" "}
                    {selectedAppointment.appointmentDate
                      ? new Date(
                          selectedAppointment.appointmentDate,
                        ).toLocaleDateString()
                      : "-"}
                  </p>
                  <p>
                    <span className="font-semibold">Time Slot:</span>{" "}
                    {selectedAppointment.timeSlot || "-"}
                  </p>
                  <p>
                    <span className="font-semibold">Status:</span>{" "}
                    <span className="inline-block rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-gray-600">
                      {selectedAppointment.status
                        ? selectedAppointment.status.toUpperCase()
                        : "-"}
                    </span>
                  </p>
                  <p>
                    <span className="font-semibold">Token #:</span>{" "}
                    {selectedAppointment.queueEntry?.tokenNumber ?? "-"}
                  </p>
                  <p>
                    <span className="font-semibold">Queue Status:</span>{" "}
                    {selectedAppointment.queueEntry?.status
                      ? selectedAppointment.queueEntry.status.toUpperCase()
                      : "-"}
                  </p>
                  <p>
                    <span className="font-semibold">Doctor:</span>{" "}
                    {selectedAppointment.doctor?.name || "-"}
                  </p>
                </div>
              </div>

              {/* Prescription Card */}
              {selectedAppointment.prescription ? (
                <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-gray-700">
                  <p className="mb-2 font-semibold text-blue-800">
                    Prescription
                  </p>
                  <p>
                    <span className="font-semibold">Notes:</span>{" "}
                    {selectedAppointment.prescription.notes || "-"}
                  </p>
                  <div className="mt-3">
                    <p className="font-semibold">Medicines:</p>
                    {selectedAppointment.prescription.medicines &&
                    selectedAppointment.prescription.medicines.length > 0 ? (
                      <div className="mt-2 overflow-hidden rounded-md border border-blue-200">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-blue-100 text-blue-800">
                            <tr>
                              <th className="px-4 py-2 font-semibold">Name</th>
                              <th className="px-4 py-2 font-semibold">
                                Dosage
                              </th>
                              <th className="px-4 py-2 font-semibold">
                                Duration
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {selectedAppointment.prescription.medicines.map(
                              (med, i) => (
                                <tr
                                  key={i}
                                  className="border-t border-blue-100"
                                >
                                  <td className="px-4 py-2">
                                    {med.name || "-"}
                                  </td>
                                  <td className="px-4 py-2">
                                    {med.dosage || "-"}
                                  </td>
                                  <td className="px-4 py-2">
                                    {med.duration || "-"}
                                  </td>
                                </tr>
                              ),
                            )}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="mt-1 text-xs text-gray-500">
                        No medicines listed
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-500">
                  No prescription attached to this appointment.
                </div>
              )}

              {/* Report Card */}
              {selectedAppointment.report ? (
                <div className="rounded-lg border border-green-100 bg-green-50 p-4 text-sm text-gray-700">
                  <p className="mb-2 font-semibold text-green-800">Report</p>
                  <div className="grid grid-cols-2 gap-3">
                    <p>
                      <span className="font-semibold">Diagnosis:</span>{" "}
                      {selectedAppointment.report.diagnosis || "-"}
                    </p>
                    <p>
                      <span className="font-semibold">Test Recommended:</span>{" "}
                      {selectedAppointment.report.testRecommended || "-"}
                    </p>
                    <p>
                      <span className="font-semibold">Remarks:</span>{" "}
                      {selectedAppointment.report.remarks || "-"}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-500">
                  No report attached to this appointment.
                </div>
              )}
            </div>
          )}
        </div>
      );
    }

    if (activePage === "My Prescriptions") {
      return (
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <h2 className="text-xl font-semibold text-gray-900">
            My Prescriptions
          </h2>

          <button
            type="button"
            onClick={handleLoadMyPrescriptions}
            className="mt-4 rounded-md bg-gray-900 px-4 py-2 text-sm text-white"
          >
            Load My Prescriptions
          </button>

          {myPrescriptions.length === 0 ? (
            <p className="mt-4 text-sm text-gray-600">No prescriptions found</p>
          ) : (
            <div className="mt-4 space-y-3">
              {myPrescriptions.map((cols) => (
                <div
                  key={cols.id}
                  className="rounded-md border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700"
                >
                  <p>
                    <span className="font-semibold">Doctor:</span>{" "}
                    {cols.doctor?.name || "-"}
                  </p>
                  <p>
                    <span className="font-semibold">Appointment Date:</span>{" "}
                    {cols.appointment?.appointmentDate
                      ? new Date(
                          cols.appointment.appointmentDate,
                        ).toLocaleDateString()
                      : "-"}
                  </p>
                  <p>
                    <span className="font-semibold">Notes:</span>{" "}
                    {cols.notes || "-"}
                  </p>

                  <div className="mt-2">
                    <p className="font-semibold">Medicines:</p>
                    {cols.medicines && cols.medicines.length > 0 ? (
                      <ul className="mt-1 list-disc pl-5">
                        {cols.medicines.map((med, index) => (
                          <li key={index}>
                            {med.name} - {med.dosage} ({med.duration})
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>No medicines listed</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (activePage === "My Reports") {
      return (
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <h2 className="text-xl font-semibold text-gray-900">My Reports</h2>

          <button
            type="button"
            onClick={handleLoadMyReports}
            className="mt-4 rounded-md bg-gray-900 px-4 py-2 text-sm text-white"
          >
            Load My Reports
          </button>

          {myReports.length === 0 ? (
            <p className="mt-4 text-sm text-gray-600">No reports found</p>
          ) : (
            <div className="mt-4 space-y-3">
              {myReports.map((item) => (
                <div
                  key={item.id}
                  className="rounded-md border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700"
                >
                  <p>
                    <span className="font-semibold">Doctor:</span>{" "}
                    {item.doctor?.name || "-"}
                  </p>
                  <p>
                    <span className="font-semibold">Appointment Date:</span>{" "}
                    {item.appointment?.appointmentDate
                      ? new Date(
                          item.appointment.appointmentDate,
                        ).toLocaleDateString()
                      : "-"}
                  </p>
                  <p>
                    <span className="font-semibold">Diagnosis:</span>{" "}
                    {item.diagnosis || "-"}
                  </p>
                  <p>
                    <span className="font-semibold">Test Recommended:</span>{" "}
                    {item.testRecommended || "-"}
                  </p>
                  <p>
                    <span className="font-semibold">Remarks:</span>{" "}
                    {item.remarks || "-"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="flex items-center">
          <div className="mr-8">
            <h2 className="m-0 text-xl">{user?.name || "Patient"}</h2>
            <span className="mt-1 rounded-2xl border border-blue-100 bg-white px-4 py-1 text-sm text-blue-400">
              {user?.role?.toUpperCase() || "PATIENT"}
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
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default PatientPanel;

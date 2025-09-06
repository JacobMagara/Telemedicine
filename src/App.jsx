import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
// import { useAuth } from "./context/AuthContext";

//Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

//Patient Pages
import Dashboard from "./pages/patient/Dashboard";
import Appointments from "./pages/patient/Appointments";
import BookAppointment from "./pages/patient/BookAppointment";
import Records from "./pages/patient/Records";
import Prescriptions from "./pages/patient/Prescriptions";
import Payments from "./pages/patient/Payments";
import Messages from "./pages/patient/Messages";

//Provider Pages
import ProviderDashboard from "./pages/provider/Providerdashboard";
import Appointmentlist from "./pages/provider/Appointmentlist";
import Patientlist from "./pages/provider/Patientlist";
import Providermessages from "./pages/provider/Providermessages";
import Medicalrecords from "./pages/provider/Medicalrecords";
import Prescription from "./pages/provider/Prescription";
import Availability from "./pages/provider/Availability";





const App = () => {
  // const { user } = useAuth();
  const user = 'provider'

  return (
    <Routes>
                      {/* Patient Routes */}
        <>
          <Route path="/login" element={!user ? <Login /> : <Navigate to = "/"/>} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </>
     
        <>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/records" element={<Records />} />
          <Route path="/prescriptions" element={<Prescriptions />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </>

                  {/* Provider Routes */}

        <>
          <Route path="/Providerdashboard" element={<ProviderDashboard />} />
          <Route path="/Appointmentlist" element={<Appointmentlist />} />
          <Route path="/Medicalrecords" element={<Medicalrecords />} />
          <Route path="/Messages" element={<Messages />} />
          <Route path="/Patientlist" element={<Patientlist />} />
          <Route path="/Prescription" element={<Prescription />} />
          <Route path="/Availability" element={<Availability />} />
          <Route path="*" element={<Navigate to="/Providerdashboard" />} />
          

        </>

      <>
        <Route path="/" element={
          user ? (
            user === 'patient' ? <Dashboard/> :
            user === 'provider' ? <ProviderDashboard /> :
            <Navigate to="/login" />
          ) : <Navigate to="/login" />
        } />
      </>


    </Routes>
  );
};

export default App;

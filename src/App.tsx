import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import { ProtectedRoute } from './components/ProtectedRoute';

// Customer Pages
import ChooseService from './pages/customer/ChooseService';
import ScheduleAppointment from './pages/customer/ScheduleAppointment';
import BookingSummary from './pages/customer/BookingSummary';
import MyAppointments from './pages/customer/MyAppointments';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import ManageServices from './pages/admin/ManageServices';
import AddEditService from './pages/admin/AddEditService';
import ManageAppointments from './pages/admin/ManageAppointments';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Customer Routes */}
      <Route element={<ProtectedRoute role="customer" />}>
        <Route path="/" element={<ChooseService />} />
        <Route path="/schedule" element={<ScheduleAppointment />} />
        <Route path="/summary" element={<BookingSummary />} />
        <Route path="/appointments" element={<MyAppointments />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute role="admin" />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/services" element={<ManageServices />} />
        <Route path="/services/new" element={<AddEditService />} />
        <Route path="/services/edit/:id" element={<AddEditService />} />
        <Route path="/appointments" element={<ManageAppointments />} />
      </Route>
    </Routes>
  );
}

export default App;

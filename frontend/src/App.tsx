import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Suspense, lazy } from "react";
import { AuthProvider } from "./contexts/AuthContext";
import { PetsProvider } from "./contexts/PetsContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Toaster } from "sonner";

import { PublicLayout } from "./components/layouts/PublicLayout";
import { DashboardLayout } from "./components/DashboardLayout";

// Lazy load pages
const Home = lazy(() => import("./pages/Home").then(m => ({ default: m.Home })));
const Pricing = lazy(() => import("./pages/Pricing").then(m => ({ default: m.Pricing })));
const Dashboard = lazy(() => import("./pages/Dashboard").then(m => ({ default: m.Dashboard })));
// Restored user routes
const Intake = lazy(() => import("./pages/Intake").then(m => ({ default: m.Intake })));
const Booking = lazy(() => import("./pages/Booking").then(m => ({ default: m.Booking })));
const Consult = lazy(() => import("./pages/Consult").then(m => ({ default: m.Consult })));
const PetProfile = lazy(() => import("./pages/PetProfile").then(m => ({ default: m.PetProfile })));
const PetProfilesList = lazy(() => import("./pages/user/PetProfilesList").then(m => ({ default: m.PetProfilesList })));
const AppointmentsList = lazy(() => import("./pages/user/AppointmentsList").then(m => ({ default: m.AppointmentsList })));
const AddPet = lazy(() => import("./pages/AddPet").then(m => ({ default: m.AddPet })));
const EditPet = lazy(() => import("./pages/EditPet").then(m => ({ default: m.EditPet })));
const Settings = lazy(() => import("./pages/Settings").then(m => ({ default: m.Settings })));

// Loading fallback
const PageLoader = () => (
  <div className="flex min-h-[100dvh] items-center justify-center bg-canvas">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand border-t-transparent" />
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <PetsProvider>
        <BrowserRouter>
        <Toaster position="bottom-right" richColors toastOptions={{
          className: 'glass-panel-dark text-white border-brand cat-ear-btn',
        }} />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public Routes with Public Layout */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/pricing" element={<Pricing />} />
            </Route>

            {/* Protected User Routes with Dashboard Layout */}
            <Route element={<ProtectedRoute requiredRole="user" />}>
              <Route path="/app" element={<DashboardLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="pets" element={<PetProfilesList />} />
                <Route path="intake" element={<Intake />} />
                <Route path="booking" element={<Booking />} />
                <Route path="appointments" element={<AppointmentsList />} />
                <Route path="consult/:id?" element={<Consult />} />
                <Route path="pets/add" element={<AddPet />} />
                <Route path="pets/:id" element={<PetProfile />} />
                <Route path="pets/:id/edit" element={<EditPet />} />
                <Route path="settings" element={<Settings />} />
              </Route>
              {/* Backward compatibility routes */}
              <Route path="/dashboard" element={<Navigate to="/app" replace />} />
              <Route path="/intake" element={<Navigate to="/app/intake" replace />} />
            </Route>

            {/* Protected Admin Routes - DISABLED PER USER REQUEST
            <Route element={<ProtectedRoute requiredRole="admin" />}>
              <Route path="/admin" element={<DashboardLayout role="admin" />}>
                <Route index element={<AdminDashboard />} />
                <Route path="doctors" element={<ManageDoctors />} />
                <Route path="inventory" element={<Inventory />} />
              </Route>
            </Route>
            */}

            {/* Protected Doctor Routes - DISABLED PER USER REQUEST
            <Route element={<ProtectedRoute requiredRole="doctor" />}>
              <Route path="/doctor" element={<DashboardLayout role="doctor" />}>
                <Route index element={<DoctorDashboard />} />
                <Route path="consult/:id" element={<LiveConsult />} />
              </Route>
            </Route>
            */}

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      </PetsProvider>
    </AuthProvider>
  );
}


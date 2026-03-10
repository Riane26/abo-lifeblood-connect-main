import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import APropos from "./pages/APropos";
import ApplicationPage from "./pages/ApplicationPage";
import ElectrophoresePage from "./pages/ElectrophoresePage";
import RendezVousPage from "./pages/RendezVousPage";
import ContactPage from "./pages/ContactPage";
import DonPage from "./pages/DonPage";
import AmbassadeurPage from "./pages/AmbassadeurPage";
import PartenairesPage from "./pages/PartenairesPage";
import CampagnesPage from "./pages/CampagnesPage";
import BlogPage from "./pages/BlogPage";
import AlertesPage from "./pages/AlertesPage";
import LoginPage from "./pages/LoginPage";
import AdminLayout from "./components/AdminLayout";
import DashboardOverview from "./pages/admin/DashboardOverview";
import AdminAppointments from "./pages/admin/AdminAppointments";
import AdminDonations from "./pages/admin/AdminDonations";
import AdminAmbassadors from "./pages/admin/AdminAmbassadors";
import AdminAlerts from "./pages/admin/AdminAlerts";
import AdminContacts from "./pages/admin/AdminContacts";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/a-propos" element={<APropos />} />
            <Route path="/application" element={<ApplicationPage />} />
            <Route path="/electrophorese" element={<ElectrophoresePage />} />
            <Route path="/rendez-vous" element={<RendezVousPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/don" element={<DonPage />} />
            <Route path="/ambassadeur" element={<AmbassadeurPage />} />
            <Route path="/partenaires" element={<PartenairesPage />} />
            <Route path="/campagnes" element={<CampagnesPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/alertes" element={<AlertesPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardOverview />} />
              <Route path="appointments" element={<AdminAppointments />} />
              <Route path="donations" element={<AdminDonations />} />
              <Route path="ambassadors" element={<AdminAmbassadors />} />
              <Route path="alerts" element={<AdminAlerts />} />
              <Route path="contacts" element={<AdminContacts />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

import { AdminDashboard } from "./admin-dashboard";

export const metadata = {
  title: "Admin Dashboard",
  description: "Password-protected PersonalityVerse admin panel for managing tests, categories, and analytics."
};

export default function AdminPage() {
  return <AdminDashboard />;
}

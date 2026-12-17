import { redirect } from "next/navigation";
import AdminLogin from "@/components/admin/login";
import { isAdminRequest } from "@/util/authServer";

// Reads the admin cookie, so it is rendered on every request.
export const dynamic = "force-dynamic";

export default function AdminPage() {
  if (isAdminRequest()) redirect("/admin/profile");

  return <AdminLogin />;
}

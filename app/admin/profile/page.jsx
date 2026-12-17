import { redirect } from "next/navigation";
import AdminPanel from "@/components/admin/panel";
import { isAdminRequest } from "@/util/authServer";

// Reads the admin cookie, so it is rendered on every request.
export const dynamic = "force-dynamic";

export default function AdminProfilePage() {
  // The API routes check the cookie again, this only keeps the page closed.
  if (!isAdminRequest()) redirect("/admin");

  return <AdminPanel />;
}

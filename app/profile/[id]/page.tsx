import { notFound, redirect } from "next/navigation";
import Profile from "@/components/profile";
import User from "@/models/User";
import { toJSON } from "@/util/apiHandler";
import dbConnect from "@/util/dbConnect";
import { getCurrentUserId } from "@/util/authServer";
import type { User as UserData } from "@/types";

// Depends on who is signed in, so it is rendered on every request.
export const dynamic = "force-dynamic";

export default async function ProfilePage({ params }: { params: { id: string } }) {
  const userId = await getCurrentUserId();
  if (!userId) redirect("/auth/login/login");
  // Everybody sees only their own profile
  if (params.id !== userId) redirect(`/profile/${userId}`);

  await dbConnect();
  const user = await User.findById(userId);
  if (!user) notFound();

  // toJSON drops the password hash (see models/User.ts)
  return <Profile user={toJSON<UserData>(user)} />;
}

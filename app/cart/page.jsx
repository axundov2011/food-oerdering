import Cart from "@/components/cart";
import User from "@/models/User";
import dbConnect from "@/util/dbConnect";
import { getCurrentUserId } from "@/util/authServer";

// Depends on who is signed in, so it is rendered on every request.
export const dynamic = "force-dynamic";

export default async function CartPage() {
  const userId = await getCurrentUserId();
  let user = null;
  if (userId) {
    await dbConnect();
    user = await User.findById(userId);
  }

  // Only plain strings cross to the client, never the user document.
  return (
    <Cart
      isLoggedIn={Boolean(user)}
      phoneNumber={user?.phoneNumber ?? ""}
      address={user?.address ?? ""}
    />
  );
}

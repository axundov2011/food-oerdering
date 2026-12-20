import type { NextApiRequest, NextApiResponse } from "next";
import User from "@/models/User";
import { profileSchema } from "@/schema/profile";
import { apiHandler, HttpError, validate } from "@/util/apiHandler";
import { requireUser } from "@/util/auth";

// Users can only reach their own record.
const requireSelf = async (req: NextApiRequest, res: NextApiResponse) => {
  const userId = await requireUser(req, res);
  if (userId !== req.query.id) throw new HttpError(403, "Not allowed.");
  return userId;
};

export default apiHandler({
  async GET(req, res) {
    const user = await User.findById(await requireSelf(req, res));
    if (!user) throw new HttpError(404, "User not found.");
    res.status(200).json(user);
  },

  // Profile fields only. The password has its own route: /api/users/password
  async PUT(req, res) {
    const userId = await requireSelf(req, res);
    const data = await validate(profileSchema, req.body);
    if (await User.exists({ email: data.email, _id: { $ne: userId } })) {
      throw new HttpError(409, "This email is already in use.");
    }
    const user = await User.findByIdAndUpdate(userId, data, { new: true });
    if (!user) throw new HttpError(404, "User not found.");
    res.status(200).json(user);
  },
});

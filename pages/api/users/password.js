import User from "@/models/User";
import bcrypt from "bcryptjs";
import { newPasswordSchema } from "@/schema/newPassword";
import { apiHandler, HttpError, validate } from "@/util/apiHandler";
import { requireUser } from "@/util/auth";

export default apiHandler({
  async PUT(req, res) {
    const userId = await requireUser(req, res);
    const { currentPassword, password } = await validate(newPasswordSchema, req.body);

    const user = await User.findById(userId).select("+password");
    if (!user?.password) {
      throw new HttpError(400, "This account signs in with GitHub or Google and has no password.");
    }
    if (!(await bcrypt.compare(currentPassword, user.password))) {
      throw new HttpError(400, "Current password is wrong.");
    }
    await User.updateOne(
      { _id: userId },
      { password: await bcrypt.hash(password, 10) }
    );
    res.status(200).json({ message: "Success" });
  },
});

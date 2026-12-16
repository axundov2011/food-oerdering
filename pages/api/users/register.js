import User from "@/models/User";
import bcrypt from "bcryptjs";
import { registerSchema } from "@/schema/register";
import { apiHandler, HttpError, validate } from "@/util/apiHandler";

export default apiHandler({
  async POST(req, res) {
    const { fullName, email, password } = await validate(registerSchema, req.body);
    if (await User.exists({ email })) {
      throw new HttpError(409, "User already exists");
    }
    const user = await User.create({
      fullName,
      email,
      password: await bcrypt.hash(password, 10),
    });
    res.status(201).json(user);
  },
});

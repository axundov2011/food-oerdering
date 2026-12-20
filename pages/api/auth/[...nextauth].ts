import NextAuth, { type NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/models/User";
import dbConnect from "@/util/dbConnect";
import bcrypt from "bcryptjs";

const LOGIN_PAGE = "/auth/login/login";

const providers: NextAuthOptions["providers"] = [
  GithubProvider({
    clientId: process.env.GITHUB_ID ?? "",
    clientSecret: process.env.GITHUB_SECRET ?? "",
  }),
  CredentialsProvider({
    name: "Credentials",
    credentials: {
      email: { label: "Email", type: "text", placeholder: "Enter your email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(credentials) {
      await dbConnect();
      const user = await User.findOne({
        email: String(credentials?.email ?? ""),
      }).select("+password");

      const isMatch =
        user?.password &&
        (await bcrypt.compare(String(credentials?.password ?? ""), user.password));
      // One message for both cases, so that nobody can probe which emails exist.
      if (!user || !isMatch) throw new Error("Wrong email or password.");

      return { id: user._id.toString(), name: user.fullName, email: user.email };
    },
  }),
];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

export const authOptions: NextAuthOptions = {
  providers,
  pages: { signIn: LOGIN_PAGE, error: LOGIN_PAGE },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    // GitHub/Google users get a record in our database on their first login.
    async signIn({ user, account }) {
      if (!account) return false;
      if (account.provider === "credentials") return true;

      await dbConnect();
      const { provider, providerAccountId } = account;
      let dbUser = await User.findOne({ provider, providerAccountId });

      if (!dbUser) {
        if (!user.email) return `${LOGIN_PAGE}?error=EmailRequired`;
        // Registration does not verify emails, so accounts are not merged by email.
        if (await User.exists({ email: user.email })) {
          return `${LOGIN_PAGE}?error=OAuthAccountNotLinked`;
        }
        dbUser = await User.create({
          fullName: user.name || user.email,
          email: user.email,
          provider,
          providerAccountId,
        });
      }
      user.id = dbUser._id.toString();
      return true;
    },
    jwt({ token, user }) {
      if (user) token.userId = user.id;
      return token;
    },
    session({ session, token }) {
      session.user.id = token.userId ?? null;
      return session;
    },
  },
};

export default NextAuth(authOptions);

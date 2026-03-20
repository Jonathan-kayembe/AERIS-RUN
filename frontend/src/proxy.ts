import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  matcher: ["/achat/:path*", "/revision/:path*", "/confirmation/:path*", "/profil/:path*"],
};

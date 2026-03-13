import { PrismaAdapter } from "@auth/prisma-adapter"
import NextAuth from "next-auth"
import { prisma } from "@/lib/prisma"
import Credentials from "next-auth/providers/credentials"
import { SignInSchema } from "./lib/zod"
import { compareSync } from "bcrypt-ts"

export const { handlers, signIn, signOut, auth } = NextAuth({
    adapter: PrismaAdapter(prisma),
    session: {
        strategy: "jwt",
    },
    pages: {
        signIn: "/login",
    },
    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {},
            },
            authorize: async (credentials) => {
                const validatedFields = SignInSchema.safeParse(credentials);

                if (!validatedFields.success) {
                    return null;
                }

                const { email, password } = validatedFields.data;

                const user = await prisma.user.findUnique({
                    where: {
                        email
                    }
                });

                if (!user || !user.password) {
                    throw new Error("Email atau password salah");
                }

                const passwordMatch = compareSync(password, user.password);

                if (!passwordMatch) return null;

                return user
            }
        })
    ],

    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const pathname = nextUrl.pathname;

            // Protected routes
            const adminRoutes = ["/admin"];
            const userRoutes = ["/user"];
            const protectedRoutes = [...adminRoutes, ...userRoutes, "/dashboard"];

            // Check if accessing protected routes
            const isAccessingProtected = protectedRoutes.some(route => pathname.startsWith(route));
            const isAccessingAdmin = adminRoutes.some(route => pathname.startsWith(route));
            const isAccessingUser = userRoutes.some(route => pathname.startsWith(route));

            // Redirect to login if not logged in and accessing protected routes
            if (!isLoggedIn && isAccessingProtected) {
                return Response.redirect(new URL("/login", nextUrl));
            }

            // RBAC: Check role for admin routes
            if (isLoggedIn && isAccessingAdmin && auth?.user?.role !== "ADMIN") {
                return Response.redirect(new URL("/user/dashboard", nextUrl));
            }

            // RBAC: Check role for user routes (allow both ADMIN and USER)
            if (isLoggedIn && isAccessingUser && !["ADMIN", "USER"].includes(auth?.user?.role || "")) {
                return Response.redirect(new URL("/login", nextUrl));
            }

            // Redirect logged-in users from login page
            if (isLoggedIn && pathname.startsWith("/login")) {
                const redirectUrl = auth?.user?.role === "ADMIN" ? "/admin/dashboard" : "/user/dashboard";
                return Response.redirect(new URL(redirectUrl, nextUrl));
            }

            // Redirect from legacy /dashboard to role-specific dashboard
            if (isLoggedIn && pathname === "/dashboard") {
                const redirectUrl = auth?.user?.role === "ADMIN" ? "/admin/dashboard" : "/user/dashboard";
                return Response.redirect(new URL(redirectUrl, nextUrl));
            }

            return true;
        },
        jwt({ token, user }) {
            if (user) {
                token.role = user.role;
                token.id = user.id;
            }

            return token;
        },
        session({ session, token }) {
            session.user.id = token.id as string;
            session.user.role = token.role as string;
            return session;
        }
    }
})

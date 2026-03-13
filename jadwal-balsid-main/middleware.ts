import { auth } from "@/auth"

export default auth;

export const config = {
    matcher: [
        "/admin/:path*",
        "/user/:path*",
        "/dashboard/:path*",
        "/login",
        "/register"
    ]
}

import { createAuthClient } from "better-auth/react"

const client = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || process.env.BETTER_AUTH_URL,
})

export const authClient = client
export const { signIn, signUp, signOut, useSession } = client
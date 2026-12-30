
import { cookies, headers } from "next/headers";

export default async function Nav() {
  const cookieStore = await cookies();
  const requestHeaders = await headers();
  const isAuthenticated = Boolean(
    cookieStore.get("token")?.value ||
      cookieStore.get("jwt")?.value ||
      requestHeaders.get("authorization")?.startsWith("Bearer "),
  );

  return (
    <div className="fixed w-full border border-red-500 px-4 py-8 bg-white/80 text-black">
        <nav className="flex justify-between">
            <div>
                <p>Kronchie.core</p>
            </div>
            <div>
                {isAuthenticated ? (
                  <img src="/profile.png" alt="Profile" className="h-8 w-8 rounded-full" />
                ) : (
                  <a href="/login" className="border bg-[#647C59] border-black text-white transition-all duration-200 hover:rounded-full active:rounded-full hover:bg-[#506747] active:bg-[#506747] rounded-xl px-5 py-3">Login</a>
                )}
            </div>
        </nav>
    </div>
  );
}

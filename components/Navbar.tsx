"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="flex items-center justify-between p-6">
      <div className="text-2xl tracking-tight">
      </div>
      <div>
        {session ? (
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span>{session.user?.name}</span>
              <span>{session.user?.email}</span>
            </div>
            {session.user?.image && (
              <Image src={session.user.image} alt="Profile" width={40} height={40} className="ring-2 ring-indigo-50" />
            )}
            <button onClick={() => signOut()} className="px-4 py-2">Sign Out</button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button onClick={() => signIn("google")} className="px-4 py-2 flex items-center gap-2"> Google
            </button>
            <button onClick={() => signIn("github")} className="px-4 py-2 flex items-center gap-2">GitHub</button>
          </div>
        )}
      </div>
    </nav>
  );
}
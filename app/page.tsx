import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <main className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-20 flex flex-col items-center text-center">
          <h1 className="mb-6 tracking-tight">
            Please Sign In to <br />
            <span>Access Your Dashboard</span>
          </h1>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-black">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-16">
        <header className="mb-12">
          <h1 className="tracking-tight"> Welcome back, <span>{session.user?.name}</span> </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/cloudinary" className="group">
            <div className="h-full p-8 rounded-3xl flex flex-col overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4">
              </div>
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 border border-blue-100 group-hover:scale-110 transition-transform">
                <img></img>
              </div>
              <h3 className="mb-2">Cloudinary</h3>
              <p className="leading-relaxed mb-6 flex-grow">
                Automatic file and media backup system. Manage your assets securely.
              </p>
              <div className="flex items-center">
                Go to Cloudinary <span className="ml-2">→</span>
              </div>
            </div>
          </Link>

          <Link href="/githubbackup" className="group">
            <div className="h-full p-8 flex flex-col overflow-hidden relative">
              <h3 className="mb-2">GitHub Backup</h3>
              <p className="leading-relaxed mb-6 flex-grow">
                Keep your repositories and projects backed up and synchronized.</p>
              <div className="flex items-center">
                Go to GitHub <span className="ml-2">→</span>
              </div>
            </div>
          </Link>

          <Link href="/prism" className="group">
            <div className="h-full p-8 flex flex-col overflow-hidden relative">
              <h3 className="mb-2">Prism Snippets</h3>
              <p className="leading-relaxed mb-6 flex-grow">
                Store and organize your code snippets with beautiful syntax highlighting.
              </p>
              <div className="flex items-center">
                Go to Prism <span className="ml-2">→</span>
              </div>
            </div>
          </Link>
        </div>
      </div >
    </main >
  );
}
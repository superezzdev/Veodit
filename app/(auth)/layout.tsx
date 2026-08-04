import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 bg-[#09090b] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-violet-600/15 blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute inset-0 grid-pattern opacity-30" />
      </div>

      {/* Header brand link */}
      <div className="relative z-10 mb-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/20">
            <span className="text-base font-bold text-white">V</span>
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">
            Veodit
          </span>
        </Link>
      </div>

      {/* Auth Form Container */}
      <div className="relative z-10 w-full max-w-md flex justify-center">
        {children}
      </div>

      {/* Footer copyright */}
      <div className="relative z-10 mt-8 text-center text-xs text-zinc-600">
        &copy; {new Date().getFullYear()} Veodit. Open-source AI Video Editor.
      </div>
    </div>
  );
}

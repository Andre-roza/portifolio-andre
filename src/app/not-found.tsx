import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#050816]">
      <div className="text-center px-4">
        <p className="text-[#7C5CFF] text-sm font-medium uppercase tracking-widest mb-4">404</p>
        <h1 className="text-4xl font-bold text-[#F8FAFC] mb-4">Página não encontrada</h1>
        <p className="text-[#94A3B8] mb-8">Esta página não existe ou foi removida.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7C5CFF] text-white text-sm font-medium hover:bg-[#9B7FFF] transition-colors"
        >
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}

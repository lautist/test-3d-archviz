import Experience from "@/components/Experience";

export default function Home() {
  return (
    <main className="relative w-full h-screen">
      <div className="absolute top-10 left-10 z-10 pointer-events-none">
        <h1 className="text-white text-4xl font-bold uppercase tracking-tighter">
          Archivo <span className="text-blue-500">Test</span>
        </h1>
        <p className="text-neutral-400 text-sm">Haz clic en una habitación para entrar</p>
      </div>
      
      <Experience />
    </main>
  );
}
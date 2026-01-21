import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative h-[85vh] flex flex-col justify-center items-center text-center bg-gradient-to-b from-zinc-900 via-black to-zinc-950 overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>

      {/* Main content */}
      <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 drop-shadow-lg">
        Transparent Donations for a Better World.
      </h1>
      <p className="mt-6 text-lg text-zinc-400 max-w-2xl">
        Empowering trust in charitable giving through blockchain-backed transparency.
      </p>

      <div className="mt-10 flex gap-4">
        <Button className="bg-purple-600 hover:bg-purple-700 text-white text-lg px-6 py-3 rounded-full shadow-lg shadow-purple-500/20">
          Get Started
        </Button>
        <Button variant="outline" className="border-zinc-700 text-zinc-300 hover:text-white hover:border-purple-500">
          Learn More
        </Button>
      </div>
    </section>
  );
}

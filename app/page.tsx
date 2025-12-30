import { MusicDashboard } from "@/components/music-dashboard";

export default function Home() {
  return (
    <main className="h-screen w-full bg-background overflow-hidden flex flex-col">
      <MusicDashboard />
    </main>
  );
}

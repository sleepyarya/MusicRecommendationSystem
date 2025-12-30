import { Home, Library, ListMusic, Mic2, Search, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

interface SidebarProps {
    className?: string;
}

export function Sidebar({ className }: SidebarProps) {
    return (
        <div className={cn("w-64 flex flex-col h-full bg-card/50 backdrop-blur-xl border-r border-border/50", className)}>
            <div className="p-6">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
                    <Mic2 className="text-primary w-8 h-8" />
                    MuseAI
                </h1>
            </div>

            <div className="px-3 py-2">
                <h2 className="mb-2 px-4 text-xs font-semibold tracking-tight text-muted-foreground uppercase">
                    Discover
                </h2>
                <div className="space-y-1">
                    <Button variant="ghost" className="w-full justify-start gap-2 text-md font-medium">
                        <Home size={20} />
                        Home
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2 text-md font-medium">
                        <Search size={20} />
                        Search
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2 text-md font-medium">
                        <ListMusic size={20} />
                        Browse
                    </Button>
                </div>
            </div>

            <div className="px-3 py-2 flex-1 flex flex-col min-h-0">
                <h2 className="mb-2 px-4 text-xs font-semibold tracking-tight text-muted-foreground uppercase">
                    Your Library
                </h2>
                <ScrollArea className="flex-1 px-1">
                    <div className="space-y-1">
                        <Button variant="ghost" className="w-full justify-start gap-2">
                            <Library size={20} />
                            Playlists
                        </Button>
                        <Button variant="ghost" className="w-full justify-start gap-2">
                            <User size={20} />
                            Artists
                        </Button>
                        <div className="pt-4 pb-2 px-2">
                            <div className="border-t border-border/50" />
                        </div>
                        {['Chill Vibes', 'Gym Hits', 'Coding Mode', 'Top 50 Global', 'Indie Mix', 'Retro Wave', 'Jazz Café'].map((playlist) => (
                            <Button key={playlist} variant="ghost" className="w-full justify-start text-sm text-muted-foreground hover:text-foreground font-normal truncate">
                                {playlist}
                            </Button>
                        ))}
                    </div>
                </ScrollArea>
            </div>

            <div className="p-4 border-t border-border/50">
                <Button variant="outline" className="w-full justify-start gap-2 border-primary/20 hover:bg-primary/10 hover:text-primary transition-colors">
                    <User size={18} />
                    Login / Signup
                </Button>
            </div>
        </div>
    );
}

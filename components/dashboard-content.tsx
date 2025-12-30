import { Bell, ChevronLeft, ChevronRight, Play, Search, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { playlists, recommendedSongs } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";

export function DashboardContent() {
    return (
        <div className="flex-1 overflow-y-auto bg-gradient-to-b from-background to-black relative">
            {/* Header */}
            <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-background/40 backdrop-blur-xl">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="rounded-full bg-black/40 text-white hover:bg-black/60" disabled>
                        <ChevronLeft size={22} />
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-full bg-black/40 text-white hover:bg-black/60">
                        <ChevronRight size={22} />
                    </Button>
                    <div className="ml-4 relative w-80 hidden md:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                            placeholder="What do you want to play?"
                            className="pl-9 h-10 rounded-full bg-secondary/50 border-transparent focus:bg-background focus:border-primary transition-all"
                        />
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="hidden sm:flex font-semibold">Premium</Button>
                    <Button variant="ghost" size="sm" className="hidden sm:flex font-semibold">Support</Button>
                    <Button variant="ghost" size="sm" className="hidden sm:flex font-semibold">Download</Button>
                    <div className="h-6 w-px bg-white/20 hidden sm:block"></div>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <Bell size={20} />
                    </Button>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold ring-2 ring-background cursor-pointer">
                        AR
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="p-6 pb-32 space-y-8">

                {/* Categories */}
                <div className="flex gap-2">
                    <Badge variant="secondary" className="px-4 py-1.5 rounded-full cursor-pointer hover:bg-secondary/80">All</Badge>
                    <Badge variant="outline" className="px-4 py-1.5 rounded-full cursor-pointer hover:bg-secondary/40 border-0 bg-transparent text-muted-foreground hover:text-foreground">Music</Badge>
                    <Badge variant="outline" className="px-4 py-1.5 rounded-full cursor-pointer hover:bg-secondary/40 border-0 bg-transparent text-muted-foreground hover:text-foreground">Podcasts</Badge>
                    <Badge variant="outline" className="px-4 py-1.5 rounded-full cursor-pointer hover:bg-secondary/40 border-0 bg-transparent text-muted-foreground hover:text-foreground">Live Events</Badge>
                </div>

                {/* Hero / Quick Access */}
                <section>
                    <h2 className="text-3xl font-bold mb-6 tracking-tight">Good evening</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {playlists.concat(playlists).map((playlist, i) => (
                            <div key={i} className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 rounded-md overflow-hidden transition-colors cursor-pointer pr-4">
                                <img src={playlist.cover} alt={playlist.name} className="w-20 h-20 object-cover shadow-lg" />
                                <span className="font-bold truncate">{playlist.name}</span>
                                <Button size="icon" className="ml-auto rounded-full w-10 h-10 bg-primary opacity-0 group-hover:opacity-100 transition-all shadow-lg shadow-black/40 translate-y-2 group-hover:translate-y-0">
                                    <Play className="fill-current w-5 h-5 ml-0.5" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Made for You */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold tracking-tight hover:underline cursor-pointer">Made For Arya</h2>
                        <span className="text-sm font-semibold text-muted-foreground hover:underline cursor-pointer">Show all</span>
                    </div>
                    <ScrollArea>
                        <div className="flex gap-6 pb-4">
                            {[...recommendedSongs, ...recommendedSongs].map((song, i) => (
                                <Card key={i} className="w-[180px] flex-none bg-card/40 border-0 hover:bg-card/60 transition-colors group cursor-pointer">
                                    <CardContent className="p-4">
                                        <div className="relative w-full aspect-square mb-4 rounded-md overflow-hidden shadow-lg">
                                            <img src={song.cover} alt={song.title} className="object-cover w-full h-full" />
                                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2 justify-end">
                                                <Button size="icon" className="rounded-full w-12 h-12 bg-primary text-primary-foreground shadow-2xl scale-90 group-hover:scale-100 transition-all translate-y-4 group-hover:translate-y-[-8px]">
                                                    <Play className="fill-current w-6 h-6 ml-0.5" />
                                                </Button>
                                            </div>
                                        </div>
                                        <h3 className="font-semibold truncate mb-1">{song.title}</h3>
                                        <p className="text-sm text-muted-foreground line-clamp-2">By {song.artist} • {song.album}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                        <ScrollBar orientation="horizontal" />
                    </ScrollArea>
                </section>

                {/* Recently Played */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold tracking-tight hover:underline cursor-pointer">Recently Played</h2>
                        <span className="text-sm font-semibold text-muted-foreground hover:underline cursor-pointer">Show all</span>
                    </div>
                    <ScrollArea>
                        <div className="flex gap-6 pb-4">
                            {[...playlists].reverse().map((playlist, i) => (
                                <Card key={i} className="w-[180px] flex-none bg-card/40 border-0 hover:bg-card/60 transition-colors group cursor-pointer">
                                    <CardContent className="p-4">
                                        <div className="relative w-full aspect-square mb-4 rounded-md overflow-hidden shadow-lg">
                                            <img src={playlist.cover} alt={playlist.name} className="object-cover w-full h-full" />
                                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2 justify-end">
                                                <Button size="icon" className="rounded-full w-12 h-12 bg-primary text-primary-foreground shadow-2xl scale-90 group-hover:scale-100 transition-all translate-y-4 group-hover:translate-y-[-8px]">
                                                    <Play className="fill-current w-6 h-6 ml-0.5" />
                                                </Button>
                                            </div>
                                        </div>
                                        <h3 className="font-semibold truncate mb-1">{playlist.name}</h3>
                                        <p className="text-sm text-muted-foreground line-clamp-2">{playlist.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                        <ScrollBar orientation="horizontal" />
                    </ScrollArea>
                </section>

            </div>
        </div>
    );
}

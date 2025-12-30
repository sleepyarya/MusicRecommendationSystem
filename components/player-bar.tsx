import { Heart, ListMusic, Maximize2, Mic2, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Song } from "@/lib/data";

interface PlayerBarProps {
    currentSong?: Song;
    isPlaying?: boolean;
}

export function PlayerBar({ currentSong, isPlaying = false }: PlayerBarProps) {
    return (
        <div className="h-24 bg-card/60 backdrop-blur-xl border-t border-border/50 flex items-center justify-between px-6 z-50">

            {/* Current Song */}
            <div className="flex items-center gap-4 w-1/3 min-w-[200px]">
                {currentSong ? (
                    <>
                        <img
                            src={currentSong.cover}
                            alt={currentSong.title}
                            className="w-14 h-14 rounded-md object-cover shadow-lg shadow-black/40"
                        />
                        <div className="flex flex-col overflow-hidden">
                            <h4 className="text-sm font-semibold truncate hover:underline cursor-pointer">{currentSong.title}</h4>
                            <p className="text-xs text-muted-foreground truncate hover:underline cursor-pointer">{currentSong.artist}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                            <Heart size={20} />
                        </Button>
                    </>
                ) : (
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-md bg-muted/50 animate-pulse" />
                        <div className="space-y-2">
                            <div className="h-4 w-24 bg-muted/50 rounded animate-pulse" />
                            <div className="h-3 w-16 bg-muted/50 rounded animate-pulse" />
                        </div>
                    </div>
                )}
            </div>

            {/* Controls */}
            <div className="flex flex-col items-center gap-2 w-1/3 max-w-xl">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground w-8 h-8">
                        <Shuffle size={18} />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-foreground hover:text-primary w-8 h-8">
                        <SkipBack size={20} className="fill-foreground" />
                    </Button>
                    <Button size="icon" className="bg-primary text-primary-foreground hover:bg-primary/90 w-10 h-10 rounded-full shadow-lg shadow-primary/20 scale-100 hover:scale-105 transition-transform">
                        {isPlaying ? <Pause size={20} className="fill-current" /> : <Play size={20} className="fill-current ml-0.5" />}
                    </Button>
                    <Button variant="ghost" size="icon" className="text-foreground hover:text-primary w-8 h-8">
                        <SkipForward size={20} className="fill-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground w-8 h-8">
                        <Repeat size={18} />
                    </Button>
                </div>
                <div className="w-full flex items-center gap-2 text-xs text-muted-foreground font-medium">
                    <span>1:24</span>
                    <Slider defaultValue={[33]} max={100} step={1} className="w-full h-1" />
                    <span>{currentSong?.duration || "3:45"}</span>
                </div>
            </div>

            {/* Volume & Options */}
            <div className="flex items-center justify-end gap-2 w-1/3 min-w-[200px]">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                    <Mic2 size={18} />
                </Button>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                    <ListMusic size={18} />
                </Button>
                <div className="flex items-center gap-2 w-32">
                    <Volume2 size={18} className="text-muted-foreground" />
                    <Slider defaultValue={[75]} max={100} step={1} className="h-1" />
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                    <Maximize2 size={18} />
                </Button>
            </div>

        </div>
    );
}

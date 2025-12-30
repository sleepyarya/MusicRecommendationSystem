"use client"

import { useState } from "react";
import { Sidebar } from "./sidebar";
import { DashboardContent } from "./dashboard-content";
import { PlayerBar } from "./player-bar";
import { recommendedSongs, Song } from "@/lib/data";

export function MusicDashboard() {
    const [currentSong, setCurrentSong] = useState<Song>(recommendedSongs[0]);
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <div className="flex h-full w-full bg-black text-white overflow-hidden relative">
            <Sidebar className="hidden md:flex" />
            <div className="flex-1 flex flex-col min-w-0 bg-background">
                <DashboardContent />
            </div>
            <div className="absolute bottom-0 left-0 right-0">
                <PlayerBar currentSong={currentSong} isPlaying={isPlaying} />
            </div>
        </div>
    );
}

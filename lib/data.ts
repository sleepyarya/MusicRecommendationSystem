export interface Song {
    id: string;
    title: string;
    artist: string;
    album: string;
    cover: string;
    duration: string;
}

export interface Playlist {
    id: string;
    name: string;
    description: string;
    cover: string;
    songs: Song[];
}

export const playlists: Playlist[] = [
    {
        id: "1",
        name: "Discover Weekly",
        description: "Your weekly mixtape of fresh music.",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        songs: []
    },
    {
        id: "2",
        name: "Night Vibes",
        description: "Chill tracks for late night coding.",
        cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        songs: []
    },
    {
        id: "3",
        name: "Workout Energy",
        description: "Pump up your workout.",
        cover: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        songs: []
    }
];

export const recommendedSongs: Song[] = [
    {
        id: "1",
        title: "Midnight City",
        artist: "M83",
        album: "Hurry Up, We're Dreaming",
        cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        duration: "4:03"
    },
    {
        id: "2",
        title: "Blinding Lights",
        artist: "The Weeknd",
        album: "After Hours",
        cover: "https://images.unsplash.com/photo-1619983081563-430f63602796?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        duration: "3:20"
    },
    {
        id: "3",
        title: "Levitating",
        artist: "Dua Lipa",
        album: "Future Nostalgia",
        cover: "https://images.unsplash.com/photo-1496293455970-f8581aae0e3c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        duration: "3:23"
    },
    {
        id: "4",
        title: "Save Your Tears",
        artist: "The Weeknd",
        album: "After Hours",
        cover: "https://images.unsplash.com/photo-1619983081593-e2fa5b543654?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        duration: "3:35"
    },
    {
        id: "5",
        title: "Heat Waves",
        artist: "Glass Animals",
        album: "Dreamland",
        cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        duration: "3:58"
    },
    {
        id: "6",
        title: "Stay",
        artist: "The Kid LAROI, Justin Bieber",
        album: "F*CK LOVE 3: OVER YOU",
        cover: "https://images.unsplash.com/photo-1621360841012-78018d9cc93d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        duration: "2:21"
    }
];

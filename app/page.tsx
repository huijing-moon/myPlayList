"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, Play, Plus, Heart } from "lucide-react"

interface Song {
    id: string
    title: string
    artist: string
    youtubeUrl: string
    thumbnailUrl: string
    likes: number
    isLiked: boolean
}

export default function MusicPlaylistPage() {
    const [songs, setSongs] = useState<Song[]>([])
    const [newSong, setNewSong] = useState({
        title: "",
        artist: "",
        youtubeUrl: "",
    })

    const extractVideoId = (url: string) => {
        const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/
        const match = url.match(regex)
        return match ? match[1] : null
    }

    const getThumbnailUrl = (youtubeUrl: string) => {
        const videoId = extractVideoId(youtubeUrl)
        return videoId ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` : "/abstract-music-waves.png"
    }

    const addSong = () => {
        if(!newSong.title || !newSong.artist || !newSong.youtubeUrl){
            alert("제목, 가수,Youtube 링크를 입력해주세요.");
            return;
        }
        if (newSong.title && newSong.artist && newSong.youtubeUrl) {
            const song: Song = {
                id: Date.now().toString(),
                title: newSong.title,
                artist: newSong.artist,
                youtubeUrl: newSong.youtubeUrl,
                thumbnailUrl: getThumbnailUrl(newSong.youtubeUrl),
                likes: 0,
                isLiked: false,
            }
            setSongs([...songs, song])
            setNewSong({ title: "", artist: "", youtubeUrl: "" })
        }
    }

    const removeSong = (id: string) => {
        setSongs(songs.filter((song) => song.id !== id))
    }

    const openYoutube = (url: string) => {
        window.open(url, "_blank")
    }

    const toggleLike = (id: string) => {
        setSongs(
            songs.map((song) => {
                if (song.id === id) {
                    return {
                        ...song,
                        isLiked: !song.isLiked,
                        likes: song.isLiked ? song.likes - 1 : song.likes + 1,
                    }
                }
                return song
            }),
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-cyan-50 p-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                        내 음악 플레이리스트
                    </h1>
                    <p className="text-muted-foreground">좋아하는 노래들을 추가하고 관리해보세요</p>
                </div>

                {/* Add Song Form */}
                <Card className="mb-8 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <Plus className="w-5 h-5" />새 노래 추가
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                placeholder="곡명을 입력하세요"
                                value={newSong.title}
                                onChange={(e) => setNewSong({ ...newSong, title: e.target.value })}
                                className="border-purple-200 focus:border-purple-400"
                            />
                            <Input
                                placeholder="가수명을 입력하세요"
                                value={newSong.artist}
                                onChange={(e) => setNewSong({ ...newSong, artist: e.target.value })}
                                className="border-purple-200 focus:border-purple-400"
                            />
                        </div>
                        <Input
                            placeholder="YouTube 링크를 입력하세요"
                            value={newSong.youtubeUrl}
                            onChange={(e) => setNewSong({ ...newSong, youtubeUrl: e.target.value })}
                            className="border-purple-200 focus:border-purple-400"
                        />
                        <Button
                            onClick={addSong}
                            className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            플레이리스트에 추가
                        </Button>
                    </CardContent>
                </Card>

                {/* Songs List */}
                {songs.length === 0 ? (
                    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                        <CardContent className="text-center py-12">
                            <div className="text-6xl mb-4">🎵</div>
                            <h3 className="text-xl font-semibold mb-2">아직 추가된 노래가 없습니다</h3>
                            <p className="text-muted-foreground">위 폼을 사용해서 첫 번째 노래를 추가해보세요!</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {songs.map((song) => (
                            <Card
                                key={song.id}
                                className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group"
                            >
                                <CardContent className="p-0">
                                    <div className="relative overflow-hidden rounded-t-lg">
                                        <img
                                            src={song.thumbnailUrl || "/placeholder.svg"}
                                            alt={`${song.title} thumbnail`}
                                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <Button
                                                onClick={() => openYoutube(song.youtubeUrl)}
                                                size="lg"
                                                className="bg-red-600 hover:bg-red-700 text-white rounded-full"
                                            >
                                                <Play className="w-6 h-6" />
                                            </Button>
                                        </div>
                                        <div className="absolute top-2 right-2">
                                            <Button
                                                onClick={() => toggleLike(song.id)}
                                                size="sm"
                                                variant="secondary"
                                                className={`rounded-full p-2 backdrop-blur-sm transition-all duration-200 ${
                                                    song.isLiked
                                                        ? "bg-red-500/90 hover:bg-red-600/90 text-white"
                                                        : "bg-white/90 hover:bg-white text-gray-600"
                                                }`}
                                            >
                                                <Heart className={`w-4 h-4 ${song.isLiked ? "fill-current" : ""}`} />
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-semibold text-lg mb-1 line-clamp-2">{song.title}</h3>
                                        <p className="text-muted-foreground mb-2">{song.artist}</p>
                                        <div className="flex items-center gap-1 mb-4 text-sm text-muted-foreground">
                                            <Heart className="w-4 h-4" />
                                            <span>{song.likes}개의 좋아요</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                onClick={() => openYoutube(song.youtubeUrl)}
                                                className="flex-1 bg-red-600 hover:bg-red-700"
                                            >
                                                <Play className="w-4 h-4 mr-2" />
                                                YouTube에서 듣기
                                            </Button>
                                            <Button
                                                onClick={() => removeSong(song.id)}
                                                variant="outline"
                                                size="icon"
                                                className="border-red-200 text-red-600 hover:bg-red-50"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Stats */}
                {songs.length > 0 && (
                    <div className="mt-8 text-center">
                        <p className="text-muted-foreground">
                            총 <span className="font-semibold text-purple-600">{songs.length}</span>곡이 플레이리스트에 있습니다
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}

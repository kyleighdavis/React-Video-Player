import "./App.css";
import VideoJS from "./components/videojs";
import { useRef } from "react";

function App() {
  const playerRef = useRef(null);

  const videoJsOptions = {
    autoplay: false,
    controls: true,
    responsive: true,
    playbackRates: [0.25, 0.5, 1, 1.5, 2],
    fluid: true,
    sources: [
      {
        src: "https://ik.imagekit.io/roadsidecoder/yt/example.mp4/ik-master.m3u8?tr=sr-240_360_720_1080",
        type: "application/x-mpegURL",
      },
    ],
    tracks: [
      {
        kind: "subtitles",
        src: "/english.vtt",
        srclang: "en",
        label: "English",
        default: true,
      },
      {
        kind: "chapters",
        src: "/chapters.vtt",
        srclang: "en",
        label: "Chapters",
        default: true,
      },
    ],
    poster:
      "https://ik.imagekit.io/roadsidecoder/yt/example.mp4/ik-thumbnail.jpg?tr=so-5",
  };

  const handlePlayerReady = (player) => {
    playerRef.current = player;

    player.on("waiting", () => {
      console.log("player is waiting");
    });

    player.on("dispose", () => {
      console.log("player will dispose");
    });
  };

  return (
    <div style={{ maxWidth: "800px" }}>
      <VideoJS options={videoJsOptions} onReady={handlePlayerReady} />
    </div>
  );
}

export default App;

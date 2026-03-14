import VideoCard from "./VideoCard";
import { motion } from "motion/react";

interface Video {
  id: number;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  timestamp: string;
  channelName: string;
}

interface VideoRowProps {
  videos: Video[];
}

function VideoRow({ videos }: VideoRowProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
      {videos.map((video) => (
        <VideoCard
          key={video.id}
          title={video.title}
          thumbnail={video.thumbnail}
          duration={video.duration}
          views={video.views}
          timestamp={video.timestamp}
          channelName={video.channelName}
        />
      ))}
    </div>
  );
}

export default VideoRow;

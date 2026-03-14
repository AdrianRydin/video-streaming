import { useState } from "react";
import { MoreVertical, Clock } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

interface VideoCardProps {
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  timestamp: string;
  channelName: string;
  channelAvatar?: string;
}
function VideoCard({
  title,
  thumbnail,
  duration,
  views,
  timestamp,
  channelName,
  channelAvatar,
}: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      <div className="relative aspect-video rounded-xl overflow-hidden bg-[#1a1a1a] mb-3">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="transition-transform duration-300 group-hover:scale-105"
        />

        {/* Duration */}
        <div className="absolute buttom-2 right-2 bg-black/80 backdrop-blur-sm px-1.5 py-0.5 rounded text-xs font-semibold text-white">
          {duration}
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Video Info */}
      <div className="flex space-x-3">
        <div className="shrink-0">
          <div className="w-9 h-9 rounded-full bg-linear-to-br from-[#ff4458] via-[#00d9ff] to-[#00ff87] flex items-center justify-center text-white font-semibold text-sm">
            {channelName.charAt(0)}
          </div>
        </div>

        {/* Title And Details */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-white line-clamp-2 mb-1 group-hover:text-[#00d9ff] transition-colors">
            {title}
          </h3>
          <p className="text-xs text-gray-400 hover:text-gray-300 transition-colors">
            {channelName}
          </p>
          <div className="flex items-center space-x-1 text-xs text-gray-400">
            <span>{views} views</span>
            <span>•</span>
            <span>{timestamp}</span>
          </div>
        </div>

        {/* More Options */}
        <button className="shrink-0 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-white transition-all p-1">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

export default VideoCard;

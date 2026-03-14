"use client";

import { useState } from "react";
import Header from "./components/Header";
import GlowEffect from "./components/GlowEffect";
import { Sidebar } from "./components/Sidebar";
import CategoryBadge from "./components/CategoryBadge";
import VideoRow from "./components/VideoRow";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const videos = [
    {
      id: 1,
      title:
        "Epic Gaming Moments That Will Blow Your Mind | Esports Highlights 2026",
      thumbnail:
        "https://images.unsplash.com/photo-1772587003187-65b32c91df91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBlc3BvcnRzJTIwY29tcGV0aXRpdmV8ZW58MXx8fHwxNzczNTE2OTQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "15:42",
      views: "2.3M",
      timestamp: "2 days ago",
      channelName: "GameMaster Pro",
    },
    {
      id: 2,
      title: "The Ultimate Cooking Guide: 10 Amazing Recipes You Need to Try",
      thumbnail:
        "https://images.unsplash.com/photo-1589714379796-37d4bc8655c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwZm9vZCUyMHJlY2lwZSUyMGtpdGNoZW58ZW58MXx8fHwxNzczNDk0NjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "22:15",
      views: "1.8M",
      timestamp: "5 days ago",
      channelName: "Chef's Table",
    },
    {
      id: 3,
      title: "Exploring The Most Beautiful Places On Earth | Travel Vlog",
      thumbnail:
        "https://images.unsplash.com/photo-1692685820422-61b43dff3fca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmUlMjBsYW5kc2NhcGUlMjBzY2VuaWN8ZW58MXx8fHwxNzczNTE2OTQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "18:30",
      views: "3.5M",
      timestamp: "1 week ago",
      channelName: "Wanderlust Adventures",
    },
    {
      id: 4,
      title: "Tech Review: Latest Gadgets You Must Have in 2026",
      thumbnail:
        "https://images.unsplash.com/photo-1721864428866-811f04fbd1cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZ2FkZ2V0cyUyMHJldmlldyUyMHVuYm94aW5nfGVufDF8fHx8MTc3MzUxNjk0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "12:45",
      views: "892K",
      timestamp: "3 days ago",
      channelName: "Tech Insider",
    },
    {
      id: 5,
      title: "Complete Full Body Workout Routine for Beginners",
      thumbnail:
        "https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd29ya291dCUyMGV4ZXJjaXNlJTIwZ3ltfGVufDF8fHx8MTc3MzUxNjk0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "25:20",
      views: "1.2M",
      timestamp: "4 days ago",
      channelName: "FitLife Coach",
    },
    {
      id: 6,
      title: "Spring Fashion Trends 2026: Style Guide & Outfit Ideas",
      thumbnail:
        "https://images.unsplash.com/photo-1764805354913-953132e82086?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3R5bGUlMjB0cmVuZHklMjBvdXRmaXR8ZW58MXx8fHwxNzczNTE1MTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "10:18",
      views: "654K",
      timestamp: "6 days ago",
      channelName: "Style Maven",
    },
    {
      id: 7,
      title: "Live Concert Experience | Incredible Performance 2026",
      thumbnail:
        "https://images.unsplash.com/photo-1764805354913-953132e82086?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGNvbmNlcnQlMjBsaXZlJTIwcGVyZm9ybWFuY2V8ZW58MXx8fHwxNzczNDk0NjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "45:30",
      views: "5.2M",
      timestamp: "2 weeks ago",
      channelName: "Music Live",
    },
    {
      id: 8,
      title: "Digital Art Tutorial: Create Stunning Illustrations",
      thumbnail:
        "https://images.unsplash.com/photo-1592782098974-8bd948765d2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBjcmVhdGl2ZSUyMHBhaW50aW5nJTIwZHJhd2luZ3xlbnwxfHx8fDE3NzM1MTY5NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "32:05",
      views: "423K",
      timestamp: "1 week ago",
      channelName: "Art Studio",
    },
    {
      id: 9,
      title: "Science Explained: Understanding Quantum Physics Simply",
      thumbnail:
        "https://images.unsplash.com/photo-1758685734156-3c5d35bae1d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwZWR1Y2F0aW9uJTIwbGVhcm5pbmclMjB0dXRvcmlhbHxlbnwxfHx8fDE3NzM1MTY5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "28:40",
      views: "2.1M",
      timestamp: "3 days ago",
      channelName: "ScienceHub",
    },
    {
      id: 10,
      title: "Best Comedy Compilation 2026 | Try Not To Laugh Challenge",
      thumbnail:
        "https://images.unsplash.com/photo-1527224857830-43a7acc85260?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21lZHklMjBmdW5ueSUyMGxhdWdoJTIwZW50ZXJ0YWlubWVudHxlbnwxfHx8fDE3NzM1MTY5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "20:12",
      views: "4.7M",
      timestamp: "1 day ago",
      channelName: "Laugh Factory",
    },
    {
      id: 11,
      title: "Supercar Review: The Fastest Cars in The World",
      thumbnail:
        "https://images.unsplash.com/photo-1765202660411-93ccaeece110?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBhdXRvbW90aXZlJTIwcmFjaW5nJTIwc3BlZWR8ZW58MXx8fHwxNzczNTE2OTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "16:55",
      views: "1.5M",
      timestamp: "5 days ago",
      channelName: "Auto Reviews",
    },
    {
      id: 12,
      title: "Wildlife Documentary: Amazing Animals in Their Natural Habitat",
      thumbnail:
        "https://images.unsplash.com/photo-1677915762983-c64fc9152c45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjB3aWxkbGlmZSUyMGFuaW1hbHMlMjBmb3Jlc3R8ZW58MXx8fHwxNzczNTE2OTQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      duration: "42:18",
      views: "3.9M",
      timestamp: "2 weeks ago",
      channelName: "Nature Explorer",
    },
  ];
  return (
    <section className="min-h-screen bg-[#0f0f0f] text-white relative">
      <GlowEffect />
      <div className="relative z-10">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <Sidebar isOpen={sidebarOpen} />

        <main
          className={`pt-14 transition-all duration-300 ${sidebarOpen ? "lg:pl-60" : ""}`}
        >
          <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-450 mx-auto">
            <div className="mb-6">
              <CategoryBadge
                categories={[
                  "All",
                  "Gaming",
                  "Cooking",
                  "Travel",
                  "Tech",
                  "Fitness",
                  "Fashion",
                  "Music",
                  "Art",
                  "Comedy",
                ]}
              />
            </div>
            <VideoRow videos={videos} />
          </div>
        </main>
      </div>
    </section>
  );
}

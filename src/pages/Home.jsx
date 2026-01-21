import React from "react";
import ProjectCard from "../components/ProjectCard";

const Home = () => {
  const projects = [
    { title: "Clean Water Drive", goal: 100, raised: 40, status: "Verified" },
    { title: "Child Education Fund", goal: 200, raised: 150, status: "Pending" },
    { title: "Flood Relief Support", goal: 300, raised: 260, status: "Verified" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white flex flex-col items-center py-16">
      <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
        Ongoing Donation Campaigns
      </h2>
      <div className="flex flex-wrap justify-center gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </div>
  );
};

export default Home;

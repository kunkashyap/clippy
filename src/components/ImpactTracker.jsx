import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Users, Heart } from "lucide-react";

const ImpactTracker = () => {
  const stats = [
    { icon: <Heart className="w-6 h-6 text-pink-400" />, value: "₹2,45,000+", label: "Total Donations" },
    { icon: <Users className="w-6 h-6 text-cyan-400" />, value: "850+", label: "Active Donors" },
    { icon: <TrendingUp className="w-6 h-6 text-purple-400" />, value: "72%", label: "Funds Utilized" },
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-zinc-900 via-zinc-950 to-black relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[60rem] h-[60rem] bg-cyan-500/10 rounded-full blur-[180px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Transparent Impact Tracker
        </h2>
        <p className="text-zinc-400 mb-12 max-w-2xl mx-auto">
          Real-time statistics reflecting the transparency and reach of our donation ecosystem.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-2xl bg-zinc-800/60 border border-zinc-700 backdrop-blur-md shadow-lg hover:border-cyan-400/40 transition"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-3xl font-bold text-white">{item.value}</h3>
              <p className="text-zinc-400 mt-2">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ImpactTracker;

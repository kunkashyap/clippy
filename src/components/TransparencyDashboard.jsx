import React from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const TransparencyDashboard = () => {
  const fundData = [
    { name: "Education", amount: 50000 },
    { name: "Clean Water", amount: 35000 },
    { name: "Healthcare", amount: 20000 },
  ];

  const spendData = [
    { name: "Direct Impact", value: 70 },
    { name: "Operations", value: 20 },
    { name: "Reserve", value: 10 },
  ];

  const COLORS = ["#06b6d4", "#818cf8", "#facc15"];

  return (
    <section className="relative bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 text-white py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
          Transparency Dashboard
        </h2>
        <p className="text-zinc-400 mt-3">
          See how your donations are making an impact in real time.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Bar Chart */}
        <div className="bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-xl font-semibold mb-4 text-cyan-300">
            Funds Raised per Cause
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={fundData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
              <XAxis dataKey="name" stroke="#a1a1aa" />
              <YAxis stroke="#a1a1aa" />
              <Tooltip contentStyle={{ background: "#18181b", border: "none" }} />
              <Bar dataKey="amount" fill="#06b6d4" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-xl font-semibold mb-4 text-cyan-300">
            Fund Allocation Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={spendData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {spendData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#18181b", border: "none" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default TransparencyDashboard;

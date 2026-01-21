import { Coins, ShieldCheck, Globe } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <Coins size={48} className="text-purple-400 mb-4" />,
      title: "Make a Donation",
      description:
        "Donors contribute funds securely through our transparent portal powered by modern encryption.",
    },
    {
      icon: <ShieldCheck size={48} className="text-purple-400 mb-4" />,
      title: "Verified on Blockchain",
      description:
        "Every donation is immutably recorded on the blockchain to ensure end-to-end transparency and trust.",
    },
    {
      icon: <Globe size={48} className="text-purple-400 mb-4" />,
      title: "NGOs Receive Funds",
      description:
        "Partner NGOs receive verified funds instantly and update project progress in real time.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-black via-[#0b0012] to-[#1a001e] text-white">
      <div className="max-w-6xl mx-auto text-center px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
          How TransparaDonor Works
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="p-8 bg-[#0e0018] rounded-2xl shadow-lg hover:shadow-purple-500/20 transition-all duration-300 hover:scale-105"
            >
              <div className="flex flex-col items-center">
                {step.icon}
                <h3 className="text-2xl font-semibold mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from "react";

export default function Services() {
  const isDark = false;
  const services = [
    {
      id: 1,
      title: "Wash & Fold",
      description:
        "Professional washing with premium detergents and neat folding service. Perfect for daily wear.",
      price: "35/kg",
  icon: "Laundry",
      features: ["Premium Detergents", "Softner Included", "Neat Folding"],
    },
    {
      id: 2,
      title: "Wash,Fold & Press",
      description:
        "Expert at neatly removing any wrinkles on the clothes with perfect ironing.",
      price: "₹100/item",
  icon: "Ironing",
      features: ["Clean Press", "Fabric Care", "Professional Finish", "Wrinkle-Free"],
    },
    {
      id: 3,
      title: "Blanket Wash",
      description:
        "Professional steam ironing with crisp results. Perfect for shirts and formal wear.",
      price: "₹80/kg",
  icon: "Blanket",
      features: ["Premium Detergent", "Fresh", "Beautiful Fragrance"],
    },
  ];

  return (
    <div>
      {/* Services Section */}
  <section id="services" className={`py-16 text-center ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gradient-to-b from-cream-50 to-cream-100'}`}>
        <h3 className="text-4xl font-extrabold text-[#b57261] mb-4 text-center drop-shadow-lg">
          Our Services
        </h3>

        <div className="flex flex-col md:flex-row justify-center items-start gap-8 px-4">
          {services.map((service) => (
            <div
              key={service.id}
              className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-2 border-cream-100'} shadow-lg rounded-xl px-6 py-8 text-left w-full md:w-80 hover:scale-105 hover:shadow-xl transition-all duration-300`}
            >
              <div className="text-5xl mb-4 text-center font-bold text-cream-300">{service.icon}</div>
              <h4 className="text-xl font-bold mb-3 text-center">
                {service.title}
              </h4>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} mb-3 text-center`}>{service.description}</p>
              <p className={`${isDark ? 'text-blue-200 font-semibold' : 'font-semibold text-cream-300'} mb-4 text-center text-lg`}>{service.price}</p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-cream-200 rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="py-16 px-8 md:px-20 bg-cream-100 text-center"
      >
        <h3 className="text-4xl font-extrabold text-[#b57261] mb-4 text-center drop-shadow-lg">
          How It Works
        </h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white'} p-8 shadow-lg rounded-xl hover:scale-105 hover:shadow-xl transition-all duration-300 border-2 ${isDark ? '' : 'border-cream-100'} group`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-black text-2xl font-bold mb-4 mx-auto ${isDark ? 'bg-gray-700' : 'bg-cream-300'} group-hover:scale-110 transition-transform`}>
              1
            </div>
            <h4 className={`text-xl font-bold mb-3 ${isDark ? 'text-blue-200' : 'text-cream-300'}`}>Drop</h4>
            <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Drop your clothes in trustable hands.
            </p>
          </div>
          <div className="p-8 shadow-lg rounded-xl bg-white hover:scale-105 hover:shadow-xl transition-all duration-300 border-2 border-cream-100 group">
            <div className="w-16 h-16 bg-cream-300 rounded-full flex items-center justify-center text-black text-2xl font-bold mb-4 mx-auto group-hover:scale-110 transition-transform">
              2
            </div>
            <h4 className="text-xl font-bold mb-3 text-cream-300">Clean</h4>
            <p className="text-gray-600">
              We wash, fold, and clean your clothes with care.
            </p>
          </div>
          <div className="p-8 shadow-lg rounded-xl bg-white hover:scale-105 hover:shadow-xl transition-all duration-300 border-2 border-cream-100 group">
            <div className="w-16 h-16 bg-cream-300 rounded-full flex items-center justify-center text-black text-2xl font-bold mb-4 mx-auto group-hover:scale-110 transition-transform">
              3
            </div>
            <h4 className="text-xl font-bold mb-3 text-cream-300">Pick Up</h4>
            <p className="text-gray-600">
              Fresh, clean clothes ready for pick up.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
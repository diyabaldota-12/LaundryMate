import React from "react";

function Hero() {
  const isDark = false;
  return (
    <section
  id="home"
  className={`h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-[#F5F0EC] text-gray-900'}`}
>
  {/* Left Text Section */}
  <div className="flex-1 text-center md:text-left space-y-8">
    <div className="inline-block relative">
      <h2 className="text-4xl md:text-5xl font-extrabold text-[#b57261] mb-4 text-center drop-shadow-lg">
        Laundry Services by PICT
      </h2>
      <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-cream-200 animate-[underline_2s_ease-out_forwards] my-[-9px]"></span>
    </div>

    <h3 className="text-2xl md:text-3xl font-semibold text-cream-300 animate-[popUp_1s_ease-out]">
      Welcome to LaundryMate
    </h3>

    <p className="text-lg md:text-xl max-w-2xl leading-relaxed text-gray-800 animate-[popUp_1s_ease-out]">
      Make your laundry experience at PICT better and cleaner with our
      dedicated laundry website. Quick, easy, and student-friendly. We
      simplify your laundry needs with transparent pricing, real-time
      updates, and convenient services designed for students.
    </p>

    {/* CTA Button with heavier contrast */}
    <button className="bg-cream-300 text-white px-8 py-3 rounded-full font-semibold text-lg hover:brightness-90 hover:text-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
      Get Started
    </button>
  </div>

  {/* Right Image Section */}
  <div className="flex-1 flex justify-center mt-10 md:mt-0">
    <div className="relative group">
      <img
        src="/laundry.gif"
        alt="Laundry animation"
        className="w-80 md:w-[400px] lg:w-[500px] rounded-xl shadow-2xl border-4 border-cream-200 group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute -top-4 -right-4 w-8 h-8 bg-cream-300 rounded-full opacity-80 group-hover:animate-pulse"></div>
      <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-cream-200 rounded-full opacity-80 group-hover:animate-bounce"></div>
    </div>
  </div>
</section>

  );
}

export default Hero;

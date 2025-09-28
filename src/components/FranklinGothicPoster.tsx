import React from "react";

export default function UnderlinedHeadingPage() {
  return (
    <div className="min-h-screen flex justify-center bg-yellow-100 px-4 py-8 px-8">
      {/* Wrapper that sizes to heading and adapts to screen width */}
      <div className="w-full max-w-6xl text-center ">
        {/* Italic Heading */}
        <h1 className="text-8xl sm:text-5xl md:text-[4.5rem] italic font-extrabold text-black tracking-wider mr-4">
          Showdown at the printers!!!
        </h1>

        {/* Underline below heading */}
        <div className="h-[2px] bg-black mt-2  mx-5"></div>

        {/* Subtext below underline */}
        <p className="mt-2 text-lg sm:text-xl md:text-3xl italic text-black tracking-wide">
          Most designers, however, favor Franklin Gothic over News Gothic in
          their work
        </p>

        {/* Underline below subtext */}
        <div className="h-[2px] bg-black  mx-5"></div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-10 divide-x divide-black mt-6">
          {/* Left Section - Smaller */}
          <div className="md:col-span-3 flex flex-col text-left ml-10">
            <div className="text-3xl sm:text-4xl md:text-4xl font-bold uppercase tracking-tight leading-[1.8]">
              BREAKING NEWS
            </div>

            <div className="text-6xl sm:text-7xl md:text-9xl font-extrabold uppercase tracking-tighter ">
              1902
            </div>
            <div className="text-3xl sm:text-4xl md:text-4xl font-bold uppercase tracking-tight ">
              AMERICAN TYPE
            </div>
            <div className="text-4xl sm:text-5xl md:text-5xl font-bold uppercase tracking-wider">
              FOUNDERS
            </div>
          </div>

          {/* Right Section - Larger */}
          <div className="md:col-span-5 flex flex-col text-left pl-8">
            <div className="text-5xl sm:text-6xl md:text-[9rem] font-black tracing-widest -mt-6">
              FRANKLIN
            </div>
            <div className="text-7xl sm:text-8xl md:text-[11rem] lg:text-[11rem] font-black leading-none tracking-wider">
              GOTHIC
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[2px] bg-black mt-4"></div>

        {/* Subheading */}
        <div className="text-3xl sm:text-4xl md:text-[5rem] font-black tracking-wider mt-4 -ml-8">
          MORRIS FULLER BENTON
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-x divide-black mt-6 gap-2 ml-6">
          {/* Left Column */}
          <div className="lg:col-span-3 bg-yellow-100 p-4 flex flex-col gap-4 text-left">
            <div>
              <h2 className="text-lg font-bold mb-1">The Life</h2>
              <p className="text-xs leading-relaxed mb-2">
                Having spent the last seven years of his life as of his life as of his life as of his life asof his life asof his life as often expected
                to take on many responsibilities...
              </p>
              <h2 className="text-lg font-bold mb-1">The Legacy</h2>
              <p className="text-xs leading-relaxed">
                Together, John Doe and Ben Taylor became one of the strongest of his life asof his life asof his life as
                teams of the modern age...
              </p>
            </div>

            <div className="border-t-2 border-black"></div>

            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-wide">
                NECESSITY
              </p>
              <p className="text-sm font-semibold tracking-widest">
                IS THE MOTHER OF
              </p>
              <p className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wide mb-2">
                INVENTION
              </p>
              <p className="text-xs leading-relaxed">
                More than 10 years after the tragedy, broader stories emerged,
                one of them into a movement that transformed problem-solving...
              </p>
            </div>
          </div>

          {/* Middle Column */}
          <div className="lg:col-span-4 p-4 flex flex-col text-left">
            <p className="text-2xl sm:text-3xl md:text-3xl font-bold">
              Franklin Gothic Is An
            </p>
            <p className="text-4xl sm:text-5xl md:text-5xl font-extrabold mt-2">
              Extra-Bold
            </p>
            <p className="text-2xl sm:text-3xl md:text-4xl mt-2">
              Sans-Serif Type
            </p>
            <p className="text-sm leading-relaxed">
              More than 10 years after the tragedy, broader stories emerged, one
              of the most profound being the innovation of his life asof his life asof his life asof his life asof his life asof his life as sparked by those
              difficult moments.
            </p>
            <div className="border-t-2 border-black my-2"></div>
            <h1 className="text-xl sm:text-2xl md:text-3xl italic font-bold">
              Benjamin Franklin, a printer
            </h1>
            <p className="text-sm leading-relaxed">
              More than 10 years after the tragedy, broader stories emerged...
            </p>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 p-4 flex flex-col gap-4 text-left">
            <div className="flex flex-col md:flex-row gap-1 md:gap-4 items-start">
              <h1 className="text-3xl sm:text-4xl md:text-7xl italic font-bold">
                Franklin
              </h1>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-semibold italic">
                  takes on
                </span>
                <span className="text-2xl sm:text-3xl font-bold italic">
                  NEWS
                </span>
              </div>
            </div>

            <div className="text-5xl sm:text-6xl md:text-9xl font-bold italic">
              Gothic
            </div>

            {/* FIX: Was text-center, now text-left */}
            <div className="text-lg sm:text-xl md:text-xl underline underline-offset-4 decoration-2 text-left">
              More than 10 years after broader stories emerged...
            </div>

            <div className="bg-black text-white px-4 py-1 text-2xl sm:text-4xl font-bold md:text-5xl italic m-2 tracking-wider text-left mr-10">
              Italic on 1910
            </div>

            <p className="text-md leading-relaxed italic ml-2">
              More than 10 years
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

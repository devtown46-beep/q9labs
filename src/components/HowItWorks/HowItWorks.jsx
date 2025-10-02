import BlueBgButton from "../BlueBgButton/BlueBgButton";
import Heading from "../Heading/Heading";
import WhyQ9 from "../WhyQ9/WhyQ9";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Spot the Bottleneck",
      description:
        "Identify your business inefficiency in sales, hiring, learning, or shopping.",
    },
    {
      number: "02",
      title: "Activate Your AI Agent",
      description:
        "Deploy a ready-made AI agent or customize one for your workflow.",
    },
    {
      number: "03",
      title: "Scale with Confidence",
      description:
        "Scale faster with automation—while we handle infrastructure, updates, and compliance.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="text-white py-6 relative overflow-hidden px-4 sm:px-6 md:px-8"
      style={{
        backgroundImage: "url('/img/lines.png')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right",
        backgroundSize: "auto 100%",
      }}
    >
      <div className="max-w-8xl mx-auto text-center mb-14">
        <Heading heading="How It" highlight="Works" />

        {/* Steps */}
        <div className="relative flex flex-col md:flex-row justify-between items-stretch md:items-start gap-12 md:gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center md:w-1/3 group relative z-10"
            >
              {/* Circle with number */}
              <div className="relative w-25 h-25 rounded-full border border-cyan-400 flex items-center justify-center text-3xl font-semibold bg-black overflow-hidden group-hover:shadow-lg transition duration-300">
                <span className="z-10">{step.number}</span>
                <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-cyan-400 rounded-tl-full scale-0 group-hover:scale-100 transition-transform duration-300 origin-bottom-right"></div>
              </div>

              {/* Title */}
              <h3 className="text-cyan-400 font-semibold text-xl md:text-2xl mt-6 md:mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-white text-sm md:text-[14px] max-w-[280px] md:max-w-xs">
                {step.description}
              </p>
            </div>
          ))}

          {/* Dotted Line Connector (only desktop) */}
          <div className="hidden md:block absolute top-[52px] left-[17%] w-[66%] h-[1px] z-0">
            {/* Glowing gradient on the left */}
            <div className="absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-cyan-400/80 to-transparent rounded-full blur-sm"></div>

            {/* Dashed line */}
            <div className="w-full h-full border-t border-dashed border-cyan-500"></div>
          </div>
        </div>

        {/* Button */}
        <div className="mt-12 flex justify-center">
          <BlueBgButton text="See It in Action" />
        </div>
      </div>

      {/* Why Q9 Section */}
      <WhyQ9 />
    </section>
  );
}

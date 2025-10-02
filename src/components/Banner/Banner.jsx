import Heading from "../Heading/Heading";
import Button from "../TransButton/TransButton";

export default function Banner() {
  return (
    <section className="py-6 px-6 ">
      <div className="md:max-w-[700px] lg:max-w-[950px] xl:max-w-[1150px] 2xl:max-w-[1400px] mx-auto">
        <div className="bg-gradient-to-r from-[#03020A] via-[#030306] to-[#04060A] rounded-2xl h-auto border border-gray-700 md:p-7 lg:p-0 overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between px-8  gap-8 ">
            
            {/* Left Content */}
            <div className=" text-center pt-5 sm:pt-0  md:text-left lg:ml-12 ">
              <Heading heading='Have A' highlight='Problem?' />
              <p className="text-gray-400 mb-4 lg:text-lg">
                Let us build an AI Agent that works for your business.
              </p>

              {/* Button */}
              <div className="flex justify-center md:justify-start mb-6 md:mb-0">
                  <Button text='Learn More' />
              </div>
                
            </div>

            {/* Right Image */}
            <div className="hidden md:w-1/2 md:flex justify-right ">
              <img
                src="/img/banner.png" // Replace this with your image path
                alt="AI Illustration"
                className="w-full md:ml-15 lg:ml-30 h-full "
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

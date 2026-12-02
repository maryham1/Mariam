import { useComponent } from "../Context/ScrollContext";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { useInView } from "../hook/useInView";
import { BiReflectHorizontal } from "react-icons/bi";

function About() {
  const { aboutRef } = useComponent();
  const [ref, isVisible] = useInView({
    threshold: 0.15,
  });
  return (
    <section
      className={`${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"} transition-all duration-700 ease-in-out px-[30px] laptop:px-[70px] tablet:40px `}
      id="about"
    >
      <div ref={aboutRef} className="flex flex-col gap-10 ">
        <div>
          <h1 className="font-geist text-3xl capitalize laptop:text-5xl tablet:text-4xl">
            coding,Break, debug, ship, repeat 😎.
          </h1>
        </div>
        <div
          className={` ${isVisible ? "animate-slide-in-left opacity-100 translate-y-0" : "translate-y-20 opacity-0"} transition-all duration-700 ease-in-out flex flex-col justify-normal gap-10 tablet:flex-row tablet:justify-between tablet:items-center tablet:gap-0 laptop:flex-row laptop:justify-between laptop:items-center laptop:gap-0`}
          ref={ref}
        >
          <div
            className="bg-stone-900/50 rounded-4xl w-auto h-auto shadow-xl p-7 font-geist text-lg text-stone-400 space-y-5 laptop:space-y-10 tablet:w-[400px] tablet:text-xl laptop:w-[700px] laptop:text-2xl"
            ref={ref}
          >
            <p className="">
              I build modern, responsive, and user-friendly web and mobile
              applications using React, React Native, Next.js, TypeScript,
              JavaScript, Redux, Tailwind CSS, Supabase, Node.js, Express.js,
              and Prisma, with a strong focus on performance, usability, and
              maintainable code. My goal is not just to make things work, but to
              make them feel smooth and intuitive.
            </p>
            <p>
              I’ve worked on different projects, including Samfos Engineering, a
              business website with e-commerce functionality, TaskFlow, a mobile
              task management application, a car wash service site and Lumina
              Law Firm, a legal services website. Through these projects, I’ve
              gained experience building interactive interfaces, integrating
              APIs, implementing backend functionality, managing application
              data, and creating practical solutions to real-world problems.
            </p>
            <p>
              {" "}
              I enjoy solving problems, exploring new technologies, and adding
              thoughtful UI details that make applications more engaging without
              compromising performance. For me, development goes beyond making
              things work; it’s about creating reliable, intuitive, and
              meaningful digital experiences across web and mobile platforms.
              When I’m not coding, I’m usually playing console games, either
              trying to beat a tough boss or simply enjoying the experience.
            </p>
          </div>
          <div>
            {/* <img
            src="\dev\mariam.jpeg"
            className="rounded-4xl w-[400px] h-[500px] laptop:w-[400px] laptop:h-[700px] tablet:w-[300px] tablet:h-[400px]"
          /> */}
            <div ref={ref}>
              <LazyLoadImage
                src="\dev\mariam.jpeg"
                className={`${isVisible ? "animate-scale opacity-100 translate-y-0" : " translate-y-20 opacity-0"} transition-all duration-700 ease-in-out rounded-4xl w-[400px] h-[500px] laptop:w-[400px] laptop:h-[700px] tablet:w-[300px] tablet:h-[400px] object-cover`}
                effect="blur"
                alt="project"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

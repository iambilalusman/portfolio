
"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faEye, faDownload } from "@fortawesome/free-solid-svg-icons";

const Hero = () => {
  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-8 font-mono sm:px-6 sm:py-12 md:px-8 md:py-16">

      <div className="flex w-full min-w-0 flex-col items-start gap-5 sm:gap-6">

        {/* Profile Image */}
        <img
          src="/Home_Img/bg.png"
          alt="Muhammad Bilal"
          className="h-24 w-24 rounded-full border border-gray-300 object-cover sm:h-28 sm:w-28 md:h-32 md:w-32"
        />

        {/* Name */}
        <h1 className="whitespace-nowrap text-2xl font-bold leading-tight text-black sm:text-4xl md:text-5xl">
          Muhammad Bilal
        </h1>

        {/* Role */}
        <p className="max-w-full text-sm leading-7 text-gray-600 sm:text-base md:text-lg">
          Frontend Developer | Learning Full-Stack Development
        </p>

        {/* About */}
        <p className="w-full max-w-3xl text-sm leading-7 text-gray-700 sm:text-base sm:leading-8">
          I'm a Frontend Developer learning Full-Stack Development. I enjoy
          building modern web applications and improving my skills through
          practical projects.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-6 pt-1 text-xl text-gray-600 sm:gap-7 sm:text-2xl">
          <a
            href="https://github.com/iambilalusman"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition hover:text-black"
          >
            <FontAwesomeIcon icon={faGithub} />
          </a>

          <a
            href="https://www.linkedin.com/in/iambilalusman"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition hover:text-blue-700"
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </a>

          <a
            href="https://x.com/iambilalusman"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="transition hover:text-black"
          >
            <FontAwesomeIcon icon={faXTwitter} />
          </a>
        </div>

        {/* Resume Buttons */}
        <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">

          {/* View Resume */}
          <a
            href="https://iamresume.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-black px-5 py-3 text-sm text-black transition hover:bg-black hover:text-white sm:w-auto sm:text-base"
          >
            <FontAwesomeIcon icon={faEye} />
            View Resume
          </a>

          {/* Download Resume */}
          <a
            href="/Muhammad Bilal _ Developer Portfolio.pdf"
            download="Muhammad Bilal _ Developer Portfolio.pdf"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3 text-sm text-white transition hover:bg-gray-800 sm:w-auto sm:text-base"
          >
            <FontAwesomeIcon icon={faDownload} />
            Download Resume
          </a>

        </div>

      </div>
    </section>
  );
};

export default Hero;

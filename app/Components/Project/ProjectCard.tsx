
"use client";

import React, { useState } from "react";
import ProjectButton from "./ProjectButton";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  liveDemo: string;
  sourceCode: string;
  techStack: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  image,
  liveDemo,
  sourceCode,
  techStack,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="w-full min-w-0 overflow-hidden rounded-md border border-gray-200 p-4 transition hover:bg-gray-50 sm:p-5">

        {/* Image */}
        <div className="mb-6 w-full md:mb-0">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-label={`View ${title} project image`}
            className="block w-full cursor-pointer overflow-hidden rounded-md"
          >
            <img
              src={image}
              alt={title}
              className="aspect-video h-auto w-full object-cover transition duration-300 hover:scale-[1.02] md:max-h-64"
            />
          </button>
        </div>

        {/* Content */}
        <div className="w-full min-w-0">

          {/* Title */}
          <h3 className="break-words text-xl font-semibold text-black sm:text-2xl">
            {title}
          </h3>

          {/* Description */}
          <p className="mt-3 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            {description}
          </p>

          {/* Tech Stack */}
          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm leading-7 text-gray-500 sm:text-base">

            {techStack.map((tech, index) => (
              <span key={index} className="whitespace-nowrap">
                {tech}
                {index !== techStack.length - 1 && (
                  <span className="ml-2">•</span>
                )}
              </span>
            ))}

          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">

            {liveDemo && (
              <ProjectButton href={liveDemo}>
                Live Demo
              </ProjectButton>
            )}

            <ProjectButton href={sourceCode}>
              Source Code
            </ProjectButton>

          </div>

        </div>
      </div>

      {/* Image Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-5"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={image}
              alt={title}
              className="max-h-[85vh] max-w-full rounded-lg object-contain"
            />
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            aria-label="Close image"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl text-black shadow transition hover:bg-gray-200"
          >
            &times;
          </button>
        </div>
      )}
    </>
  );
};

export default ProjectCard;

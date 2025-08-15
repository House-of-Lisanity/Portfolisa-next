import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/types/project";

export default function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const isGoogleDrive = project.videoUrl?.includes("drive.google.com");
  const isMp4 = project.videoUrl?.toLowerCase().endsWith(".mp4");

  return (
    <div className="project-card">
      <h3>
        <Link href={`/projects/${project.slug}`} className="hover:underline">
          {project.title}
        </Link>
      </h3>

      {!compact && (
        <>
          {project.videoUrl ? (
            isGoogleDrive ? (
              <div>
                <iframe
                  src={project.videoUrl.replace("/view", "/preview")}
                  title={project.title}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              </div>
            ) : isMp4 ? (
              <video
                src={project.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "0.5rem",
                }}
              />
            ) : (
              <iframe
                src={project.videoUrl}
                title={project.title}
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            )
          ) : (
            <Image
              src={project.imageUrl!}
              alt={`${project.title} screenshot`}
              width={960}
              height={540}
            />
          )}
        </>
      )}

      <p>
        {compact
          ? project.description.slice(0, 100).trim() + "..."
          : project.description}
      </p>

      <ul className="project-tags">
        {project.stack.map((tech, i) => (
          <li key={i} className="bg-gray-100 px-2 py-1 rounded">
            {tech}
          </li>
        ))}
      </ul>

      <div className="project-links">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Live Site
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        )}
        {!compact && project.videoUrl && !isGoogleDrive && (
          <a href={project.videoUrl} target="_blank" rel="noopener noreferrer">
            Demo Video
          </a>
        )}
      </div>
    </div>
  );
}

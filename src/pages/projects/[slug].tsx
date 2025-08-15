import { GetStaticPaths, GetStaticProps } from "next";
import { projects } from "@/assets/projects";
import Head from "next/head";
import Link from "next/link";
import type { Project } from "@/types/project";
import Image from "next/image";

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = projects.map((project) => ({
    params: { slug: project.slug },
  }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async (context) => {
  const slug = context.params?.slug;
  const project = projects.find((p) => p.slug === slug);
  return {
    props: {
      project,
    },
  };
};

export default function ProjectPage({ project }: { project: Project }) {
  if (!project) return <div>Project not found.</div>;

  const { title, description, stack, repoUrl, liveUrl, imageUrl, videoUrl } =
    project;

  const isGoogleDrive = videoUrl?.includes("drive.google.com");
  const isMp4 = videoUrl?.toLowerCase().endsWith(".mp4");

  return (
    <>
      <Head>
        <title>{title} | Lisa Jorgensen</title>
        <meta name="description" content={description} />
      </Head>

      <main className="container-default py-12 space-y-8">
        <h1 className="text-3xl font-bold text-primary">{title}</h1>

        {(videoUrl || imageUrl) && (
          <div className="media-wrapper">
            {videoUrl ? (
              isGoogleDrive ? (
                <iframe
                  src={videoUrl.replace("/view", "/preview")}
                  title={title}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : isMp4 ? (
                <video
                  src={videoUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                />
              ) : (
                <iframe
                  src={videoUrl}
                  title={title}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              )
            ) : (
              <Image
                src={imageUrl!}
                alt={`${title} screenshot`}
                width={960}
                height={540}
              />
            )}
          </div>
        )}

        <p className="text-lg">{description}</p>

        <ul className="flex flex-wrap gap-2 text-sm text-subtle">
          {stack.map((tech, i) => (
            <li key={i} className="bg-gray-100 px-3 py-1 rounded">
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex gap-6 flex-wrap pt-4">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Visit Live Site
            </a>
          )}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              View Code
            </a>
          )}
        </div>

        <div className="pt-8">
          <Link href="/#portfolio" className="text-accent hover:underline">
            ← Back to Portfolio
          </Link>
        </div>
      </main>
    </>
  );
}

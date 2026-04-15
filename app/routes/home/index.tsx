import type {
  Project,
  StrapiPost,
  StrapiProject,
  StrapiResponse,
} from "~/types";
import type { Route } from "./+types/index";

import FeaturedProjects from "~/components/FeaturedProjects";
import AboutPreview from "~/components/AboutPreview";
import BlogPreview from "~/components/BlogPreview";
import ContactPage from "../contact";
import type { Post } from "~/types";

/* ---------------- META ---------------- */

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Venhar Zeneli Portfolio" },
    { name: "description", content: "Welcome to Venhar Zeneli Portfolio" },
  ];
}

/* ---------------- LOADER ---------------- */

export async function loader({ request }: Route.LoaderArgs): Promise<{
  projects: Project[];
  posts: Post[];
}> {
  const [projectsRes, postRes] = await Promise.all([
    fetch(
      `${import.meta.env.VITE_API_URL}/projects?filters[Feature][$eq]=true&populate=*`,
    ),
    fetch(`${import.meta.env.VITE_API_URL}/posts?sort[0]=date:desc&populate=*`),
  ]);

  if (!projectsRes.ok || !postRes.ok) {
    throw new Error("Failed to fetch the projects or posts");
  }

  const projectJson: StrapiResponse<StrapiProject> = await projectsRes.json();
  const postJson: StrapiResponse<StrapiPost> = await postRes.json();

  const projects = projectJson.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.Title,
    description: item.Description,
    image: item.Image?.url ? `${item.Image.url}` : "/images/no-image.png",
    imageFormats: item.Image?.formats || null,
    url: item.Url,
    date: item.Date,
    category: item.Category,
    featured: item.Feature || false,
    github: item.GithubRepository,
  }));

  const posts = postJson.data.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    image: item.image?.url ? `${item.image.url}` : "/images/no-image.png",
    imageFormats: item.image?.formats || null,
    body: item.body,
    excerpt: item.excerpt,
    date: item.date,
  }));

  return { projects, posts };
}

/* ---------------- HOME PAGE ---------------- */

const HomePage = ({ loaderData }: Route.ComponentProps) => {
  const { projects, posts } = loaderData;

  return (
    <>
      <FeaturedProjects projects={projects} count={2} />

      <AboutPreview />

      <ContactPage />
      <BlogPreview posts={posts} />
    </>
  );
};

export default HomePage;

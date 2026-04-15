import AboutPreview from "~/components/AboutPreview";
import type { StrapiResponse } from "~/types";
import type { Route } from "./+types";
import { useLoaderData } from "react-router";

type Timeline = {
  id: number;
  title: string;
  type: string;
  place: string;
  period: string;
  location?: string;
  description: string;
  date: string;
};

type StrapiTimeline = {
  id: number;
  title: string;
  type: string;
  place: string;
  period: string;
  location?: string;
  description: string;
  date: string;
};

export async function loader(): Promise<{ timeline: Timeline[] }> {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/timelines?sort=date:desc`,
  );

  if (!res.ok) throw new Error("Failed to fetch timeline");

  const json: StrapiResponse<StrapiTimeline> = await res.json();

  const timeline = json.data.map((item) => ({
    id: item.id,
    title: item.title,
    type: item.type,
    place: item.place,
    period: item.period,
    location: item.location,
    description: item.description,
    date: item.date,
  }));

  return { timeline };
}

export default function AboutMe() {
  const { timeline } = useLoaderData<typeof loader>();

  return <AboutPreview timeline={timeline} />;
}

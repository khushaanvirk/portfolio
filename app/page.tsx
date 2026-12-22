import { HomeView } from "@/components/home/HomeView";

// Re-render at most once an hour so the chess rating and the streak stay current.
export const revalidate = 3600;

export default function Home() {
  return <HomeView layout="skill" />;
}

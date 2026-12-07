import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/league-gothic/latin-400.css";
import "./style.css";
export const metadata = {
  title: "Greedy Adventures | Skydive around the world",
  description:
    "Explore skydiving destinations, compare tandem packages and plan your first jump.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

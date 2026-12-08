import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/league-gothic/latin-400.css";
import "./style.css";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import CallbackWidget from "./callback";
import Concierge from "./concierge";

export const metadata = {
  title: {
    default: "Greedy Adventures | Skydive around the world",
    template: "%s",
  },
  description:
    "Explore skydiving destinations, compare tandem packages and plan your first jump with the Greedy Adventures jump concierge.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <CallbackWidget />
        <Concierge />
      </body>
    </html>
  );
}

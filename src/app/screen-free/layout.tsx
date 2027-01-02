import "./quiet.css";
import { ThingDefs } from "@/components/screen-free/Things";

export default function ScreenFreeLayout({ children }: { children: React.ReactNode }) {
  return <div className="quiet"><ThingDefs />{children}</div>;
}

import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Audiovisual } from "./pages/Audiovisual";
import { AudioPodcast } from "./pages/AudioPodcast";
import { Photography } from "./pages/Photography";
import { Articles } from "./pages/Articles";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "audiovisual", Component: Audiovisual },
      { path: "audio-podcast", Component: AudioPodcast },
      { path: "photography", Component: Photography },
      { path: "articles", Component: Articles },
    ],
  },
]);
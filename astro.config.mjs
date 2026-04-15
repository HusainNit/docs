// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightSidebarTopics from "starlight-sidebar-topics";
import starlightThemeRapide from "starlight-theme-rapide";

export default defineConfig({
  integrations: [
    starlight({
      title: "My Docs",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/withastro/starlight",
        },
      ],
      components: {
        Sidebar: "./src/components/Sidebar.astro",
      },
      plugins: [
        starlightThemeRapide(),
        starlightSidebarTopics([
          {
            label: "Starlight Docs",
            // This matches src/content/docs/starlight/getting-started.mdx
            link: "/starlight/getting-started/",
            icon: "star",
            items: [
              {
                label: "Getting Started",
                // NO trailing slash here
                autogenerate: { directory: "starlight" },
              },
            ],
          },
          {
            label: "Computer Networking",
            // This matches src/content/docs/computer-networking/basic/concepts.mdx
            link: "/computer-networking/basic/concepts/",
            icon: "laptop",
            items: [
              {
                label: "Networking Basics",
                // NO trailing slash here
                autogenerate: { directory: "computer-networking/basic" },
              },
            ],
          },
        ]),
      ],
    }),
  ],
});

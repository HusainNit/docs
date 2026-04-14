// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightSidebarTopics from "starlight-sidebar-topics";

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
        // Point to the local file you just created
        Sidebar: "./src/components/Sidebar.astro",
      },
      plugins: [
        starlightSidebarTopics([
          {
            label: "Guides",
            // Add trailing slashes to your links
            link: "/guides/example/",
            icon: "laptop",
            items: [
              // This automatically grabs everything in src/content/docs/guides/
              {
                label: "All Guides",
                autogenerate: { directory: "guides" },
              },
              // If you want ONLY the extraGuids folder to appear as its own group:
              {
                label: "Extra Guides Only",
                autogenerate: { directory: "extraGuids" },
              },
            ],
          },
          {
            label: "Reference",
            link: "/reference/example/",
            icon: "books",
            items: [
              // This automatically grabs everything in src/content/docs/reference/
              {
                label: "All References",
                autogenerate: { directory: "reference" },
              },
            ],
          },
        ]),
      ],
    }),
  ],
});

import design from "@arashnrim/design";
import { defineConfig } from "astro/config";

import vercel from "@astrojs/vercel";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://arash.codes",
  compressHTML: true,
  integrations: [design(), icon()],
  adapter: vercel(),
  redirects: {
    "/blog": {
      status: 301,
      destination: "https://blog.arash.codes",
    },
    "/guestbook": {
      status: 301,
      destination: "https://guestbook.arash.codes",
    },
  },
});

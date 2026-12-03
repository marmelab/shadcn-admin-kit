// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLinksValidator from "starlight-links-validator";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import rehypeCodeGroup from "rehype-code-group";
import expressiveCode from "astro-expressive-code";
import { pluginFullscreen } from "expressive-code-fullscreen";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import rehypeAstroRelativeMarkdownLinks from "astro-rehype-relative-markdown-links";
import { unified } from "@astrojs/markdown-remark";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('vite').Plugin} */
const inlineChangelogPlugin = {
  name: "inline-changelog",
  enforce: "pre",
  transform(code, id) {
    if (!id.endsWith("changelog.mdx")) return;
    const changelogPath = resolve(__dirname, "../CHANGELOG.md");
    const changelogContent = readFileSync(changelogPath, "utf-8");
    return [code, changelogContent].join("\n");
  },
};

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "Shadcn Admin Kit",
      plugins: [
        starlightLinksValidator({ components: [["FrameworkCard", "href"]] }),
      ],
      customCss: ["./src/styles/global.css"],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/marmelab/shadcn-admin-kit",
        },
      ],
      favicon: "/icon.png",
      logo: {
        light: "./public/logo-light.svg",
        dark: "./public/logo-dark.svg",
        alt: "Shadcn Admin Kit",
      },
      head: [
        // add Umami analytics script tag.
        {
          tag: "script",
          attrs: {
            src: "https://gursikso.marmelab.com/script.js",
            "data-website-id": "de7d7ee2-edef-4865-98f9-9dbfff042997",
            defer: true,
            async: true,
          },
        },
        {
          tag: "script",
          content: `window.addEventListener('load', () => document.querySelector('.site-title').href = 'https://marmelab.com/shadcn-admin-kit/')`,
        },
      ],
      sidebar: [
        {
          label: "Getting Started",
          items: [
            "install",
            "quick-start-guide",
            "guides-and-concepts",
            "changelog",
            "migrate",
          ],
        },
        {
          label: "Application configuration",
          items: [
            "admin",
            "resource",
            "customroutes",
            "dataproviders",
            "security",
            "translation",
          ],
        },
        {
          label: "Page components",
          items: ["list", "edit", "show", "create"],
        },
        {
          label: "Data Display",
          items: [
            "datadisplay",
            "arrayfield",
            "badgefield",
            "booleanfield",
            "bulkactionstoolbar",
            "columnsbutton",
            "count",
            "datatable",
            "datefield",
            "emailfield",
            "exportbutton",
            "filefield",
            "imagefield",
            "listpagination",
            "numberfield",
            "recordfield",
            "referencearrayfield",
            "referencefield",
            "referencemanycount",
            "referencemanyfield",
            enterpriseEntry("ReferenceManyToManyFieldBase"),
            "selectfield",
            "singlefieldlist",
            "sortbutton",
            "textfield",
            "togglefilterbutton",
            "urlfield",
          ],
        },
        {
          label: "Data Edition",
          items: [
            "dataedition",
            "arrayinput",
            "autocompletearrayinput",
            "autocompleteinput",
            enterpriseEntry("AutoPersistInStoreBase"),
            "booleaninput",
            "bulkdeletebutton",
            "bulkexportbutton",
            "cancelbutton",
            "createbutton",
            "dateinput",
            "datetimeinput",
            "deletebutton",
            "editbutton",
            "fileinput",
            "numberinput",
            "radiobuttongroupinput",
            "referencearrayinput",
            "referenceinput",
            enterpriseEntry("ReferenceManyInputBase"),
            enterpriseEntry("ReferenceManyToManyInputBase"),
            enterpriseEntry("ReferenceOneInputBase"),
            "richtextinput",
            "savebutton",
            "searchinput",
            "selectinput",
            "showbutton",
            "simpleform",
            "textarrayinput",
            "textinput",
          ],
        },
        {
          label: "UI & Layout",
          items: [
            "appsidebar",
            "breadcrumb",
            "confirm",
            "error",
            "layout",
            "loading",
            "localesmenubutton",
            "loginpage",
            "notification",
            "ready",
            "refreshbutton",
            "thememodetoggle",
            "usermenu",
          ],
        },
        {
          label: "Misc",
          items: [
            enterpriseEntry("RealtimeFeatures", "Real-time"),
            enterpriseEntry("SoftDeleteFeatures", "Soft Delete"),
            enterpriseEntry("HistoryFeatures", "History"),
            "mcp",
          ],
        },
      ],
    }),
    expressiveCode({
      plugins: [pluginFullscreen(), pluginCollapsibleSections()],
    }),
    react(),
    mdx(),
  ],
  markdown: {
    // Astro 7 renders Markdown with Sätteri by default; the rehype plugins below
    // require the unified() pipeline.
    processor: unified({
      rehypePlugins: [
        // rehype-code-group pins a different @types/hast version than Astro
        // @ts-ignore
        rehypeCodeGroup,
        [
          rehypeAstroRelativeMarkdownLinks,
          {
            base: "/shadcn-admin-kit/docs/",
            collectionBase: false,
          },
        ],
      ],
    }),
  },
  redirects: {
    "/": "/shadcn-admin-kit/docs/install",
  },
  vite: {
    plugins: [tailwindcss(), inlineChangelogPlugin],
  },
  base: "/shadcn-admin-kit/docs/",
  site: "https://marmelab.com",
  build: {
    assets: "astro-assets",
  },
});

/**
 * @param {string} name
 * @param {string | undefined} label
 * @returns {any}
 */
function enterpriseEntry(name, label = undefined) {
  return {
    link: `${name.toLowerCase()}/`,
    label: label ?? name,
    attrs: { class: "enterprise" },
    badge: {
      text: "React Admin Enterprise",
      variant: "default",
    },
  };
}

/**
 * @param {string} name
 * @param {string | undefined} label
 * @returns {any}
 */
function raCoreEntry(name, label = undefined) {
  return {
    link: `https://marmelab.com/ra-core/${name.toLowerCase()}/`,
    label: label ?? name,
    attrs: { class: "ra-core", target: "_blank", rel: "noreferrer" },
    badge: {
      text: "RA Core",
      variant: "default",
    },
  };
}

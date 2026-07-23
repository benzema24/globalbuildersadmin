import { load } from "js-yaml";

export default function (eleventyConfig) {
  // let Eleventy read .yml data files (what the CMS writes)
  eleventyConfig.addDataExtension("yml,yaml", (contents) => load(contents));

  // zero-pad numbers: 1 -> "01"
  eleventyConfig.addFilter("pad", (n) => String(n).padStart(2, "0"));

  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/media");
  eleventyConfig.addPassthroughCopy("src/admin");

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
}

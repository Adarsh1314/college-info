export default function manifest() {
  return {
    name: "College Info",
    short_name: "College Info",
    description: "College Info",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#fff",
    icons: [
      {
        src: "../public/icon.png",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}

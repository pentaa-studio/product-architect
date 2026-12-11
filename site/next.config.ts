import type { NextConfig } from "next";

// The live training tool (vote + decks) runs on its own Vercel project.
// These rewrites serve it from benjamin.arthuys.com, so learners join at
// benjamin.arthuys.com/s1. Its pages request absolute paths, so each one
// is listed here.
const VOTE = "https://music-moods-vote.vercel.app";

const nextConfig: NextConfig = {
  // Old article addresses that may already be shared or indexed.
  async redirects() {
    return [
      {
        source: "/blog/morjana-puce-quantique-abondance",
        destination: "/blog/majorana-puce-quantique-abondance",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/:room(s1|s2|s3|session)", destination: `${VOTE}/:room` },
      { source: "/presentateur", destination: `${VOTE}/presentateur` },
      { source: "/animateur", destination: `${VOTE}/animateur` },
      { source: "/accueil", destination: `${VOTE}/accueil` },
      { source: "/espace", destination: `${VOTE}/espace` },
      { source: "/deck/:path*", destination: `${VOTE}/deck/:path*` },
      { source: "/api/:fn(vote|results|state|auth|admin|espace)", destination: `${VOTE}/api/:fn` },
      { source: "/qrcode.js", destination: `${VOTE}/qrcode.js` },
      { source: "/style.css", destination: `${VOTE}/style.css` },
    ];
  },
};

export default nextConfig;

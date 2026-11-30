/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // /resume-view.pdf serves the same file inline (no attachment header) so the
  // /resume page can embed it. /resume.pdf keeps the download header below.
  async rewrites() {
    return [{ source: "/resume-view.pdf", destination: "/resume.pdf" }];
  },
  async headers() {
    return [
      {
        source: "/resume.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Plabon_Shekh_Product_Manager.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

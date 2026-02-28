import { FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

export default function Page() {
  const socialLinks: { name: string; username: string; url: string; bgColor: string; icon?: any; image?: string }[] = [
    {
      name: "GitHub",
      username: "YourUsername",
      image: "/tools/github.svg",
      url: "https://github.com/yourusername",
      bgColor: "hover:bg-gray-800/10 dark:hover:bg-gray-200/10",
    },
    {
      name: "LeetCode",
      username: "YourUsername",
      icon: SiLeetcode,
      url: "https://leetcode.com/yourusername",
      bgColor: "hover:bg-orange-500/10",
    },
    {
      name: "LinkedIn",
      username: "YourUsername",
      icon: FaLinkedin,
      url: "https://linkedin.com/in/yourusername",
      bgColor: "hover:bg-blue-500/10",
    },
    {
      name: "X (Formerly Twitter)",
      username: "@yourusername",
      icon: FaXTwitter,
      url: "https://twitter.com/yourusername",
      bgColor: "hover:bg-gray-800/10 dark:hover:bg-gray-200/10",
    },
  ];

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Get in Touch
        </h1>
        <p className="text-lg text-foreground/70 mb-12">
          Feel free to reach out through any of these platforms
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex items-center justify-between p-6 rounded-xl border border-foreground/10 bg-background transition-all duration-300 ${link.bgColor}`}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-foreground/5">
                    {link.image ? (
                      <img src={link.image} alt={link.name} className="w-4 h-4 object-contain" />
                    ) : Icon ? (
                      <Icon className="w-4 h-4 text-foreground" />
                    ) : null}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{link.name}</h3>
                    <p className="text-sm text-foreground/60">{link.username}</p>
                  </div>
                </div>
                <svg
                  className="w-5 h-5 text-foreground/40 group-hover:text-foreground group-hover:translate-x-1 transition-all duration-300"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
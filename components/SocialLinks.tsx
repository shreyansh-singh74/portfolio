import Image from "next/image";
import { CiMail } from "react-icons/ci";
import { FaLinkedin } from "react-icons/fa";

const socialLinks: {
  href: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: string;
}[] = [
  {
    href: "https://github.com/shreyansh-singh74",
    image: "/tools/github.svg",
    label: "GitHub",
  },
  {
    href: "https://linkedin.com/in/shreyansh-singh-74",
    icon: FaLinkedin,
    label: "LinkedIn",
  },
  {
    href: "mailto:singhshreyansh9324@gmail.com",
    icon: CiMail,
    label: "Email",
  },
];

export default function SocialLinks() {
  return (
    <div>
      {/* Social Links */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-foreground/60 font-medium">Connect:</span>
        <div className="flex gap-3">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-foreground/5 hover:bg-foreground/10 border border-foreground/20 hover:border-foreground/30 text-foreground/70 hover:text-foreground transition-all duration-200 hover:scale-110 active:scale-95"
              >
                {social.image ? (
                  <Image
                    src={social.image}
                    alt={social.label}
                    width={20}
                    height={20}
                    className="w-5 h-5 object-contain"
                  />
                ) : Icon ? (
                  <Icon className="w-5 h-5" />
                ) : null}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

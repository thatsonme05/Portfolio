import { AtSign, Link as LinkIcon, Mail, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";

const contactLinks = [
  {
    label: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: profile.phone,
    href: `tel:${profile.phoneHref}`,
    icon: Phone,
  },
  {
    label: profile.instagram,
    href: profile.instagramUrl,
    icon: AtSign,
  },
  {
    label: profile.linkedin,
    href: profile.linkedinUrl,
    icon: LinkIcon,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line-light">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <h2 className="max-w-2xl text-balance font-display text-3xl font-semibold leading-tight tracking-tightest text-charcoal sm:text-5xl">
          Have a Shopify store, dashboard, or booking system to build?
        </h2>
        <p className="mt-5 max-w-md font-body text-muted-light">
          That&apos;s my portfolio so far — let&apos;s build something great
          together.
        </p>

        <ul className="mt-12 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {contactLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group flex items-center gap-3 border-b border-line-light py-3 font-body text-charcoal transition-colors hover:border-amber"
              >
                <item.icon
                  className="h-4 w-4 shrink-0 text-muted-light transition-colors group-hover:text-amber"
                  strokeWidth={1.75}
                />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Link from "next/link";
import SvgLogo from "../../../../../public/icons/commonLayout/header/Logo";

const quickLinks = [
  { name: "Topics", href: "/#topics" },
  { name: "Benefits", href: "/#benefits" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "Testimonials", href: "/#testimonials" },
  { name: "Contact", href: "/#contact" },
];

const forTeachers = [
  { name: "Become a Teacher", href: "/become-a-teacher" },
  { name: "Privacy Policy (GDPR)", href: "/privacy-policy" },
  { name: "Terms of Service", href: "/terms-of-service" },
  { name: "Cookie Policy", href: "/cookie-policy" },
  { name: "FAQs", href: "/faqs" },
];

const supportLinks = [
  { name: "eva@gmail.com", href: "mailto:+876657456" },
  { name: "+876657456", href: "tel:+876657456" },
];

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <section className="container mx-auto px-4 pt-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-16 mb-12 text-center md:text-left">
          {/* Logo + Description */}
          <div className="">
            <div className="flex gap-2 items-center justify-center">
              <SvgLogo />
              <h1 className="font-semibold text-lg">ANGLICTINA NA STREDNI</h1>
            </div>

            {/* <p className="text-sm text-ring leading-relaxed w-full md:w-3/4">
              The premier destination for luxury travel raffles. We connect
              dreamers with extraordinary experiences through fair, transparent,
              and secure prize draws.
            </p> */}
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-medium mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map(({ name, href }, i) => (
                <li key={i}>
                  <Link
                    href={href}
                    className="text-sm text-ring hover:text-accent transition-colors"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* for teacher */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-medium mb-4">For Teachers</h3>
            <ul className="flex flex-col gap-3">
              {forTeachers.map(({ name, href }, i) => (
                <li key={i}>
                  <Link
                    href={href}
                    className="text-sm text-ring hover:text-accent transition-colors"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-medium mb-4">Contact</h3>
            <ul className="flex flex-col gap-3">
              {supportLinks.map(({ name, href }, i) => (
                <li key={i}>
                  <Link
                    href={href}
                    className="text-sm text-ring hover:text-accent transition-colors"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom Info */}
      <div className="bg-background2 border-t">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6 py-4 px-4 text-center sm:text-left text-foreground">
          {/* Left: Copyright */}
          <p className="text-xs sm:text-sm font-semibold">
            © {new Date().getFullYear()} Anglictinanastredni. All rights
            reserved.
          </p>

          {/* Right: Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="#"
              className="text-sm font-semibold hover:text-muted-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="hidden sm:block text-muted-foreground">|</span>
            <Link
              href="#"
              className="text-sm font-semibold hover:text-muted-foreground transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

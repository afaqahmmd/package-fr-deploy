interface FooterLinkProps {
  href: string;
  label: string;
}

export function FooterLink({ href, label }: FooterLinkProps) {
  return (
    <a
      href={href}
      className="text-sm md:text-base text-gray-600 hover:text-teal-500 transition-colors"
    >
      {label}
    </a>
  );
}

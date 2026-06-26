import logo from "@/assets/aranda-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src={logo}
      alt="Aranda Barbearia"
      className={className}
      width={120}
      height={120}
    />
  );
}

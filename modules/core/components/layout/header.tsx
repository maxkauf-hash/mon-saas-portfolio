export interface HeaderProps {
  className?: string;
}

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Nos Cafés", href: "#" },
  { label: "Origines", href: "#" },
  { label: "Abonnements", href: "#" },
  { label: "Notre Engagement", href: "#" },
];

export function Header(props: HeaderProps) {
  return (
    <header
      className={`w-full max-w-[1440px] bg-white flex items-center justify-between px-[80px] py-4 ${
        props.className || ""
      }`}
    >
      {/* Logo */}
      <a href="#" className="flex items-center gap-2 text-[#2E150B] no-underline">
        {/* Icon: Vector */}
        <span className="w-[21px] h-[19.5px] bg-[#B8824D] inline-block" />
        <span className="font-['Sansita_One'] text-[24px] tracking-[0.24px] text-[#2E150B]">
          Speranza
        </span>
      </a>

      {/* Nav */}
      <nav className="flex items-center gap-[24px]">
        <div className="flex items-center gap-[16px]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-['Lexend'] text-[16px] text-[#2E150B] tracking-[0.16px] py-[37px] hover:opacity-80 transition-opacity"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Zone Recherche */}
      <div className="flex items-center">
        <div className="flex items-center gap-[16px] bg-white border border-[#6E655F] rounded-[16px] px-[16px] py-[8px] w-[328px]">
          {/* Icon: Search Vector */}
          <span className="w-[18px] h-[18px] inline-block border-[1.5px] border-[#6E655F] rounded-full" />
          <input
            type="text"
            placeholder="Rechercher un café, une origine, ..."
            className="font-['Lexend'] text-[15px] text-[#6E655F] tracking-[0.15px] bg-transparent outline-none w-full placeholder:text-[#6E655F]"
          />
        </div>
      </div>

      {/* Profil + Panier */}
      <div className="flex items-center gap-[16px]">
        {/* Icon: Profil */}
        <span className="w-[20px] h-[20px] inline-block border-[1.5px] border-[#4A2511] rounded-full" />
        {/* Icon: Panier */}
        <span className="w-[20px] h-[20px] inline-block border-[1.5px] border-[#4A2511]" />
      </div>
    </header>
  );
}
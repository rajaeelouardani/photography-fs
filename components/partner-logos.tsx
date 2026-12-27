import Image from "next/image"
import Link from "next/link"

const partners = [
  {
    name: "Université Moulay Ismail",
    logo: "/images/umi-logo.png",
    url: "https://www.umi.ac.ma/",
  },
  {
    name: "Faculté des Sciences de Meknès",
    logo: "/images/fsm-logo.png",
    url: "https://www.fs-umi.ac.ma/",
  },
  {
    name: "Tech Business Hub",
    logo: "/images/tbh-logo.png",
    url: "#",
  },
  {
    name: "IVR Club FSM",
    logo: "/images/ivr-logo.png",
    url: "https://ivrclubfs.com/",
  },
  {
    name: "Injaz Al Maghrib",
    logo: "/images/injaz-logo.png",
    url: "https://injazmorocco.org/",
  },
  {
    name: "TWINSHELP",
    logo: "/images/twinshelp-logo.png",
    url: "https://twinshelp.ma/",
  },
  {
    name: "UMI-MUN",
    logo: "/images/umi-mun-logo.png",
    url: "https://umi-mun.online",
  },
  {
    name: "RIDUGE",
    logo: "/images/riduge-logo.png",
    url: "https://riduge.online/",
  },
  {
    name: "Chess Club FSM",
    logo: "/images/chess-club-fsm-logo.jpg",
    url: "https://www.chess.com/club/faculte-des-sciences-meknes",
  },
  {
    name: "Centre d'Employabilité Francophone – ENSAM Meknès",
    logo: "/images/cef-ensam-meknes.png",
    url: "https://www.ensam-umi.ac.ma/inauguration-du-centre-demployabilite-francophone/",
  },
  {
    name: "IT Blaan",
    logo: "/images/it-blaan-logo.png",
    url: "https://www.itblaaan.com/fr",
    dark: true,
  },
]

export default function PartnerLogos() {
  return (
    <ul className="grid grid-cols-3 items-center gap-3 sm:grid-cols-4 lg:grid-cols-6">
      {partners.map((partner) => (
        <li key={partner.name}>
          <Link
            href={partner.url}
            title={partner.name}
            target="_blank"
            rel="noopener noreferrer"
            className={`relative block h-20 rounded-md transition-transform duration-300 hover:-translate-y-1 ${partner.dark ? "bg-black" : "bg-white"}`}
          >
            <Image src={partner.logo} alt={partner.name} fill sizes="180px" className="object-contain p-3" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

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
]

export default function PartnerLogos() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 items-stretch">
      {partners.map((partner) => (
        <Link
          key={partner.name}
          href={partner.url}
          className="group flex flex-col items-center justify-center gap-3 p-4 bg-white dark:bg-gray-900 rounded-lg shadow-sm dark:shadow-gray-800/50 hover:shadow-md dark:hover:shadow-gray-700/50 transition-shadow border border-gray-200 dark:border-gray-700"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="relative h-16 w-full">
            <Image
              src={partner.logo || "/placeholder.svg"}
              alt={`Logo ${partner.name}`}
              fill
              className="object-contain transition-transform group-hover:scale-105"
            />
          </div>
          <span className="text-sm font-medium text-center leading-tight text-gray-800 dark:text-gray-200">
            {partner.name}
          </span>
        </Link>
      ))}
    </div>
  )
}

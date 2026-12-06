import Image from "next/image"
import Link from "next/link"
import Reveal from "@/components/reveal"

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
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 items-stretch">
      {partners.map((partner, index) => (
        <Reveal key={partner.name} delay={index * 60}>
        <Link
          href={partner.url}
          className="group flex h-full flex-col items-center justify-center gap-3 p-4 bg-white dark:bg-gray-900 rounded-lg shadow-sm dark:shadow-gray-800/50 hover:-translate-y-1 hover:shadow-md dark:hover:shadow-gray-700/50 transition-all duration-500 border border-gray-200 dark:border-gray-700"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className={`relative h-16 w-full ${"dark" in partner && partner.dark ? "rounded-md bg-black" : ""}`}>
            <Image
              src={partner.logo || "/placeholder.svg"}
              alt={`Logo ${partner.name}`}
              fill
              sizes="180px"
              className="object-contain transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <span className="text-sm font-medium text-center leading-tight text-gray-800 dark:text-gray-200">
            {partner.name}
          </span>
        </Link>
        </Reveal>
      ))}
    </div>
  )
}

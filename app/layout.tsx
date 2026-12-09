import { Toaster } from "@/components/ui/toaster"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
	title: {
		default: "Airbnb Host Manager | Gestão de Imóveis",
		template: "%s | Airbnb Host Manager"
	},
	description:
		"Importe seus anúncios do Airbnb para o Airbnb Host Manager. Fale diretamente com os hóspedes, evite taxas e tenha controle sobre sua operação — tudo sem perder o controle dos seus dados.",
	keywords: [
		"property management",
		"vacation rentals",
		"airbnb import",
		"direct bookings",
		"rental management",
		"host platform"
	],
	authors: [
		{
			name: "Airbnb Host Manager"
		}
	],
	creator: "Airbnb Host Manager",
	openGraph: {
		type: "website",
		locale: "pt_BR",
		url: "https://cadena-airbnb.vercel.app",
		title: "Airbnb Host Manager | Gestão de Imóveis",
		description:
			"Importe seus anúncios do Airbnb para o Airbnb Host Manager. Fale diretamente com guests, avoid fees, and take control of your rental business.",
		siteName: "Airbnb Host Manager",
		images: [
			{
				url: "/opengraph.jpg",
				width: 1200,
				height: 630,
				alt: "Airbnb Host Manager | Gestão de Imóveis"
			}
		]
	},
	
	robots: {
		index: true,
		follow: true
	},
	twitter: {
		card: "summary_large_image",
		title: "Airbnb Host Manager | Gestão de Imóveis",
		description:
			"Importe seus anúncios do Airbnb para o Airbnb Host Manager. Fale diretamente com guests, avoid fees, and take control of your rental business.",
		images: ["/opengraph.jpg"]
	},
	icons: [
		{
			rel: "icon",
			type: "image/svg+xml",
			url: "/favicon.svg?v=2"
		}
	]
}

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<>
			<html lang="pt-BR" suppressHydrationWarning>
				<head>
					<link rel="stylesheet" href="https://use.typekit.net/gnn8txw.css" />
				</head>
				<body>
					<script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem("airbnb-theme");document.documentElement.classList.toggle("dark",t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches))}catch(e){}})();` }} />
					{children}
					<Toaster />
				</body>
			</html>
		</>
	)
}

import type { WebsiteConfig } from "@/types/global";

// images
import LogoImage from "@/public/assets/logo.png"
import GalleryImage1 from "@/public/assets/gallery-image-1.jpg"
import GalleryImage2 from "@/public/assets/gallery-image-2.jpg"
import GalleryImage3 from "@/public/assets/gallery-image-3.jpg"
import GalleryImage4 from "@/public/assets/gallery-image-4.jpg"
import GalleryImage5 from "@/public/assets/gallery-image-5.jpg"
import GalleryImage6 from "@/public/assets/gallery-image-6.jpg"
import GalleryImage7 from "@/public/assets/gallery-image-7.jpg"
import GalleryImage8 from "@/public/assets/gallery-image-8.jpg"
import GalleryImage9 from "@/public/assets/gallery-image-9.jpg"
import GalleryImage10 from "@/public/assets/gallery-image-10.jpg"
import GalleryImage11 from "@/public/assets/gallery-image-11.jpg"
import GalleryImage12 from "@/public/assets/gallery-image-12.jpg"
import GalleryImage13 from "@/public/assets/gallery-image-13.jpg"
import GalleryImage14 from "@/public/assets/gallery-image-14.jpg"
import GalleryImage15 from "@/public/assets/gallery-image-15.jpg"
import GalleryImage16 from "@/public/assets/gallery-image-16.jpg"


export const websiteConfig: WebsiteConfig = {
	logo: LogoImage,
	accentColor: "#111111",
	quoteCta: "Get a Free Quote",
	minwebBusinessId: "",
	name: "Aberdour Contracts Ltd",
	email: "aberdourcontractsltd@gmail.com",
	phoneNumber: "+447790909257",
	address: "47 Aberdour Ct, Blantyre, Glasgow G72 0JR",
	businessPlaceId: "ChIJf_4G7I8_iEgR_QoTJ6pAn9g",
	googleMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2244.3708936786857!2d-4.0935223231174085!3d55.76942997309034!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48883f8fec06fe7f%3A0xd89f40aa27130afd!2sAberdour%20contracts%20ltd!5e0!3m2!1sen!2suk!4v1784917810798!5m2!1sen!2suk",
	description:
		"Aberdour Contracts Ltd is a trusted roofing and property maintenance company based in Blantyre, serving Glasgow and the surrounding areas. We specialise in roofing repairs, new roofs, guttering, roofline systems and exterior property maintenance, delivering quality workmanship and reliable service on every project.",
	header: {
		background: "#FFFFFF",
		color: "#111111",
		linksStyle: "title-case",
		cta: "phone",
		desktopNavStyle: "right",
		links: [
			{ href: "/", label: "Home" },
			{ href: "/services", label: "Services" },
			{ href: "/gallery", label: "Gallery" },
			{ href: "/reviews", label: "Testimonials" },
			{ href: "/review-us", label: "Review Us" },
			{ href: "/contact", label: "Contact Us" },
		],
	},
	hero: {
		headline: "Professional Roofing Contractors in Glasgow",
		subHeading: "Reliable roofing specialists providing quality workmanship across Glasgow and Lanarkshire.",
		description:
			"Whether you need an emergency roof repair, a complete new roof or roofline improvements, Aberdour Contracts Ltd provides dependable roofing solutions backed by professional workmanship and excellent customer service.",
		backgroundImage: GalleryImage1,
	},
	formColors: {
		background: "#464646",
		color: "#ffffff",
	},
	aboutUs: [
		"Aberdour Contracts Ltd is an experienced roofing and property maintenance company based in Blantyre. We pride ourselves on providing honest advice, quality workmanship and dependable service for every customer.",
		"We undertake everything from minor roof repairs to complete roofing projects, including slate and tile roofs, flat roofing systems, guttering, fascias, soffits and storm damage repairs. Every project is completed to a high professional standard using quality materials.",
		"Our goal is simple: deliver reliable roofing solutions that protect your property and provide long-lasting results. Customer satisfaction, attention to detail and excellent workmanship remain at the heart of everything we do.",
	],
	servicesDescriptionCopy: "Aberdour Contracts Ltd Roofing Services",
	services: [
		{
			id: "roof-repairs",
			name: "Roof Repairs",
			shortDescription: "Fast and reliable repairs for all roof types.",
			description: "We repair damaged roofs, slipped slates, leaks and storm damage quickly to keep your property protected.",
			images: [GalleryImage1, GalleryImage2, GalleryImage12, GalleryImage8, GalleryImage5],
		},
		{
			id: "new-roofs",
			name: "New Roofs",
			shortDescription: "Complete roofing installations built to last.",
			description: "We install high-quality slate, tile and flat roofing systems for domestic and commercial properties.",
			images: [GalleryImage10, GalleryImage13, GalleryImage11, GalleryImage9],
		},
		{
			id: "roofline",
			name: "Roofline & Guttering",
			shortDescription: "Protect your home with quality roofline systems.",
			description: "We install and repair fascias, soffits, gutters and downpipes to improve drainage and protect your property.",
			images: [GalleryImage15, GalleryImage14, GalleryImage16],
		},
	],
	openingTimes: {
		Sunday: "Open 24 Hours",
		Monday: "Open 24 Hours",
		Tuesday: "Open 24 Hours",
		Wednesday: "Open 24 Hours",
		Thursday: "Open 24 Hours",
		Friday: "Open 24 Hours",
		Saturday: "Open 24 Hours",
	},
	landingPageImages: [
		GalleryImage1, GalleryImage2, GalleryImage3, GalleryImage4,
		GalleryImage5, GalleryImage6, GalleryImage11, GalleryImage12,
		GalleryImage13, GalleryImage14, GalleryImage15, GalleryImage16,
	],
	galleryImages: [
		GalleryImage1, GalleryImage2, GalleryImage3, GalleryImage4,
		GalleryImage5, GalleryImage6, GalleryImage7, GalleryImage8,
		GalleryImage9, GalleryImage10, GalleryImage11, GalleryImage12,
		GalleryImage13, GalleryImage14, GalleryImage15, GalleryImage16,
	],
	chatBot: {
		position: "right",
		ctaMessage: "Need roofing advice? Send us a message and we'll get back to you as soon as possible.",
		ctaMessageTimeout: 10000,
		inbox: "Your message goes directly to our team. We'll respond as soon as we're available.",
	},
	reviews: [
		{
			name: "Leeann McFall",
			review:
				"Thanks again to Stuart and the team for sorting out my embarrassingly bad fascias and gutters. The transformation is amazing. First-class service and they left everything spotless."
		},
		{
			name: "Julie Forrest",
			review:
				"I would highly recommend Stuart and his team if you're needing work done properly. They were welcoming, friendly and did an outstanding job on my roof. I couldn't have asked for better service and will definitely be recommending them to friends and family."
		},
		{
			name: "Frances Devine",
			review:
				"Stuart re-roofed my house and the workmanship was excellent. Great attention to detail, professional throughout and an all-round fantastic service. I would highly recommend Aberdour Contracts Ltd."
		},
		{
			name: "Dave Houston",
			review:
				"Great job flooring my loft. Excellent workmanship and a professional finish. Highly recommended."
		}
	],
	footer: {
		style: "footer-2",
	},
	socialMedia: [
		{
			platform: "facebook",
			label: "Facebook",
			link: "https://www.facebook.com/aberdourcontractsltd/",
		},
	],
};
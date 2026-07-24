import type { StaticImageData } from "next/image";

type HeaderLink = {
   label: string;
   href: string;
}

type ServiceItem = {
   id: string;
   name: string;
   shortDescription: string;
   description: string;
   images: StaticImageData[];
}

type OpeningDays = 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'
type OpeningTimes = Record<OpeningDays, string>;

type ChatBotSettings = {
   position: "left" | "right";
   ctaMessage: string;
   ctaMessageTimeout: number; // in milliseconds (10 seconds as default - 10000)
   inbox: string;
}

type HeaderSettings = {
   background: string;
   color: string;
   linksStyle: "upper-case" | "title-case";
   cta: "phone" | "quote";
   links: HeaderLink[];
   desktopNavStyle: "left" | "center" | "right";
}

type ReviewItem = {
   name: string;
   review: string;
}

type SocialMediaPlatform = "instagram" | "tiktok" | "facebook" | "x" | "linkedIn" | "youtube";
type SocialMediaLink = {
   platform: SocialMediaPlatform;
   label: string;
   link: string;
}
type SocialMediaLinks = SocialMediaLink[];

type FooterSettings = {
   style: "footer-1" | "footer-2";
   logoSize?: number;
   background?: string;
   color?: string;
}

type WebsiteConfig = {
   logo: StaticImageData;
   accentColor: string;
   quoteCta: string;
   minwebBusinessId: string;
   name: string;
   description: string;
   email: string;
   address: string;
   phoneNumber: string;
   googleMapEmbedUrl: string;
   businessPlaceId: string;
   header: HeaderSettings;
   formColors: {
      background: string;
      color: string;
   }
   hero: {
      headline: string;
      subHeading: string;
      description: string;
      backgroundImage: StaticImageData;
   };
   aboutUs: string[];
   servicesDescriptionCopy: string;
   services: ServiceItem[];
	openingTimes: OpeningTimes,
	landingPageImages: StaticImageData[],
	galleryImages: StaticImageData[],
	chatBot: ChatBotSettings;
   reviews: ReviewItem[];
   footer: FooterSettings;
   socialMedia?: SocialMediaLinks;
}
'use client'
import { websiteConfig } from "@/config/websiteConfig";
import { ServiceItem } from "@/types/global";
import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

type ServicesProps = {
   type: "style-1" | "style-2" | "style-3";
   services: ServiceItem[];
   nameSize?: "sm" | "m" | "ml" | "l" | "xl";
   align?: "left" | "center" | "right";
   bgColor?: string;
   textColor?: string;
}

export default function Services ({ type, services, nameSize, align, bgColor, textColor }: ServicesProps) {
   const router = useRouter();
   const bgColorsOptions = ["accent-color-10", "accent-color-30", "accent-color-50", "accent-color-70", "accent-color-90"];
   const bgColors: Record<string, string> = {
      "accent-color-10": websiteConfig.accentColor + "1a",
      "accent-color-30": websiteConfig.accentColor + "4d",
      "accent-color-50": websiteConfig.accentColor + "80",
      "accent-color-70": websiteConfig.accentColor + "b3",
      "accent-color-90": websiteConfig.accentColor + "e5",
   }

   if (type == "style-1") {
      return (
         <div className="services-list-style-1">
            {services.map(service => (
               <div 
                  key={service.id} 
                  className="service-list-item" 
                  style={{ backgroundImage: service.images.length > 0 ? `url('${service.images[0].src}')` : '' }}
                  onClick={() => router.push(`/services/${service.id}`)}
               >
                  <div className="box full dfb column gap-3 bg-white radius-20 pdx-2 pd-2">
                     <div className={`text-${nameSize || 'l'} full bold-700 text-${align || 'left'}`}>{service.name}</div>
                     <div className={`text-xs full grey-5 text-${align || 'left'}`}>{service.description}</div>
                  </div>
               </div>
            ))}
         </div>
      )
   } else if (type == "style-2") {
      return (
         <div className="services-list-style-2">
            {services.map(service => (
               <div 
                  key={service.id} 
                  className="service-list-item"
                  style={{
                     backgroundColor: bgColor
                        ? bgColorsOptions.includes(bgColor) 
                           ? bgColors[bgColor!] 
                           : bgColor || websiteConfig.accentColor 
                        : 'white',
                     color: textColor || 'black'
                  }}
                  onClick={() => router.push(`/services/${service.id}`)}
               >
                  <div className="box full column gap-5">
                     {(service.images.length > 0) && (<div className="service-list-item-style-2-image">
                        <img src={service.images[0]?.src} alt="service-image" />
                     </div>)}
                     <div className={`text-${nameSize || 'l'} full bold-700 mt-15 text-${align || 'left'}`}>{service.name}</div>
                     <div className={`text-xs full grey-5 pd-05 text-${align || 'left'}`}>{service.description}</div>
                     <div className="service-arrow-bottom">
                        <div className="box fit h-fit pd-05 pdx-05 radius-100p bg-grey-2 dfb align-center justify-center">
                           <ChevronRight />
                        </div>
                     </div>
                  </div>

               </div>
            ))}
         </div>
      )
   } else if (type == "style-3") {
      return (
         <div className="services-list-style-3">
            {services.map(service => (
               <div 
                  key={service.id} 
                  className="service-list-item"
                  onClick={() => router.push(`/services/${service.id}`)}
               >
                  <img src={service.images[0].src} alt={`${service.id}-image`} className="service-image-bg" />
                  <div className="service-information">
                     <div className="service-name text-s" style={{ color: "white" }}>{service.name}</div>
                  </div>
               </div>
            ))}
         </div>
      )
   }
}

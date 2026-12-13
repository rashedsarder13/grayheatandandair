import type { StaticImageData } from "next/image";

import heroCondenser from "../../public/images/hero-condenser.jpg";
import commercialRooftop from "../../public/images/commercial-rooftop-service.jpg";
import thermostat from "../../public/images/thermostat-control.jpg";
import condenserFans from "../../public/images/refrigerant-condenser-fans.jpg";
import insulatedLine from "../../public/images/insulated-line-vent.jpg";
import heatPump from "../../public/images/heating-heat-pump.jpg";
import commercialWall from "../../public/images/commercial-wall-units.jpg";
import ductDetail from "../../public/images/ductwork-detail.jpg";
import wallCondensers from "../../public/images/wall-mounted-condensers.jpg";
import livingRoom from "../../public/images/residential-living-room.jpg";
import ceilingWork from "../../public/images/commercial-ceiling-work.jpg";
import diagnostics from "../../public/images/ac-repair-diagnostics.jpg";

export type GalleryCategory = "Residential" | "Commercial" | "Heating" | "Cooling" | "Airflow";

export type GalleryItem = {
  src: StaticImageData;
  alt: string;
  caption: string;
  category: GalleryCategory;
  /**
   * true = stock photography that illustrates the kind of work we do.
   * Replace with the company's own job photos (and set to false) as they
   * become available. Never mark a stock photo as company work.
   */
  representative: boolean;
  credit?: { name: string; url: string };
};

export const gallery: GalleryItem[] = [
  {
    src: heroCondenser,
    alt: "Outdoor AC condenser mounted against a dark brick wall",
    caption: "Outdoor condensing unit",
    category: "Cooling",
    representative: true,
    credit: { name: "Everett Pachmann", url: "https://unsplash.com/photos/JsPkVrHMQoo" },
  },
  {
    src: commercialRooftop,
    alt: "Technicians working on a rooftop with multiple condensing units",
    caption: "Rooftop commercial equipment",
    category: "Commercial",
    representative: true,
    credit: { name: "Singapore Stock Photos", url: "https://unsplash.com/photos/iS5GDeLDk0E" },
  },
  {
    src: thermostat,
    alt: "Hand adjusting a modern digital thermostat",
    caption: "Thermostat and controls",
    category: "Residential",
    representative: true,
    credit: { name: "HUUM", url: "https://unsplash.com/photos/3_nf1qKJGf4" },
  },
  {
    src: condenserFans,
    alt: "Overhead view of condenser fans and refrigerant piping",
    caption: "Condenser fans and refrigerant lines",
    category: "Cooling",
    representative: true,
    credit: { name: "Kettenreaktion", url: "https://unsplash.com/photos/l_Vn4HlFQVw" },
  },
  {
    src: heatPump,
    alt: "Heat pump unit installed beside a brick home with landscaping",
    caption: "Heat pump outdoor unit",
    category: "Heating",
    representative: true,
    credit: { name: "alpha innotec", url: "https://unsplash.com/photos/4VCm8l6wLQY" },
  },
  {
    src: insulatedLine,
    alt: "Insulated line set and ceiling air vent",
    caption: "Insulated lines and supply vent",
    category: "Airflow",
    representative: true,
    credit: { name: "Taylor Vick", url: "https://unsplash.com/photos/qVXFewdVWn4" },
  },
  {
    src: livingRoom,
    alt: "Bright living room with a wall-mounted air handler",
    caption: "Comfortable living space",
    category: "Residential",
    representative: true,
    credit: { name: "Caroline Badran", url: "https://unsplash.com/photos/BsHycOlU6Bg" },
  },
  {
    src: commercialWall,
    alt: "Several condensing units mounted on a commercial building wall",
    caption: "Wall-mounted commercial units",
    category: "Commercial",
    representative: true,
    credit: { name: "Kien Nguyen", url: "https://unsplash.com/photos/994AH40vmVs" },
  },
  {
    src: ductDetail,
    alt: "Large teal ductwork junction",
    caption: "Supply ductwork",
    category: "Airflow",
    representative: true,
    credit: { name: "Ahmed Alani", url: "https://unsplash.com/photos/0j44Q1Nck3E" },
  },
  {
    src: diagnostics,
    alt: "Electrical testing on HVAC control components",
    caption: "Electrical diagnostics",
    category: "Cooling",
    representative: true,
    credit: { name: "Toolmash Expo", url: "https://unsplash.com/photos/PkHf7BUWbtk" },
  },
  {
    src: wallCondensers,
    alt: "Two condensing units on wall brackets against the sky",
    caption: "Bracket-mounted condensers",
    category: "Cooling",
    representative: true,
    credit: { name: "Muhammed Faizan Hussain", url: "https://unsplash.com/photos/QoFTD3kG1QM" },
  },
  {
    src: ceilingWork,
    alt: "Worker on a lift installing ceiling components in a commercial space",
    caption: "Commercial ceiling work",
    category: "Commercial",
    representative: true,
    credit: { name: "Valentin Lacoste", url: "https://unsplash.com/photos/5l991aLrCJ8" },
  },
];

export const hasRepresentativePhotos = gallery.some((g) => g.representative);

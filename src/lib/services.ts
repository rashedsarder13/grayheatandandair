import type { StaticImageData } from "next/image";

import acRepair from "../../public/images/ac-repair-diagnostics.jpg";
import acInstall from "../../public/images/ac-installation-condenser.jpg";
import heating from "../../public/images/heating-heat-pump.jpg";
import maintenance from "../../public/images/maintenance-outdoor-unit.jpg";
import refrigerant from "../../public/images/refrigerant-condenser-fans.jpg";
import ductwork from "../../public/images/ductwork-flex-ducts.jpg";
import commercial from "../../public/images/commercial-rooftop-service.jpg";

export type ServiceIcon =
  | "snowflake"
  | "air-vent"
  | "flame"
  | "clipboard"
  | "droplets"
  | "wind"
  | "building";

export type Service = {
  slug: string;
  title: string;
  /** Short label used in menus and the request form. */
  label: string;
  icon: ServiceIcon;
  image: StaticImageData;
  imageAlt: string;
  summary: string;
  intro: string;
  /** Problems customers commonly call about. Written as symptoms, not promises. */
  signs: string[];
  /** What the visit focuses on, in plain language. */
  approach: string[];
  seoTitle: string;
  seoDescription: string;
  /**
   * "facebook" = stated on the company's Facebook page (repair, installation,
   * maintenance of heating and air). "brief" = listed in the project brief;
   * confirm scope with the owner before launch.
   */
  source: "facebook" | "brief";
};

export const services: Service[] = [
  {
    slug: "ac-repair",
    title: "Air Conditioning Repair",
    label: "AC Repair",
    icon: "snowflake",
    image: acRepair,
    imageAlt: "Technician testing electrical components with a multimeter",
    summary:
      "Diagnose and address air conditioning problems to help restore reliable cooling.",
    intro:
      "When your AC stops keeping up with a Mississippi summer, you need a clear answer about what's wrong and what it takes to fix it. We troubleshoot the system, explain what we find, and talk through your repair options before the work starts.",
    signs: [
      "Air coming from the vents isn't cold",
      "The outdoor unit won't start or keeps shutting off",
      "Ice on the refrigerant lines or indoor coil",
      "Unusual noises, buzzing or burning smells",
      "Water leaking around the indoor unit",
      "Energy bills climbing without explanation",
    ],
    approach: [
      "Listen to what you've noticed and when it started",
      "Check the thermostat, electrical components and airflow",
      "Explain the problem and your options in plain terms",
      "Complete the repair you approve",
    ],
    seoTitle: "AC Repair in New Albany, MS",
    seoDescription:
      "Air conditioning not cooling? Gray Heating and Air LLC provides AC repair and troubleshooting for homes and businesses in New Albany, MS. Call (662) 317-9930.",
    source: "facebook",
  },
  {
    slug: "ac-installation",
    title: "AC Installation & Replacement",
    label: "AC Installation / Replacement",
    icon: "air-vent",
    image: acInstall,
    imageAlt: "Outdoor air conditioning condenser installed on a rooftop",
    summary:
      "HVAC installation and replacement solutions for residential and eligible commercial properties.",
    intro:
      "Replacing an air conditioner is a big decision. We look at your home or building, your current equipment and how you use the space, then help you choose a system that fits — and install it with care.",
    signs: [
      "Your system needs frequent repairs",
      "Some rooms never get comfortable",
      "Repair costs are approaching the cost of replacement",
      "You're building, remodeling or adding space",
      "Your equipment uses an older, phased-out refrigerant",
    ],
    approach: [
      "Walk through the property and your comfort goals",
      "Review equipment options that suit the space",
      "Provide a clear estimate before any work begins",
      "Install, start up and test the new system",
    ],
    seoTitle: "AC Installation & Replacement in New Albany, MS",
    seoDescription:
      "Need a new air conditioner? Gray Heating and Air LLC handles AC and HVAC installation and replacement in New Albany, MS. Request an estimate today.",
    source: "facebook",
  },
  {
    slug: "heating",
    title: "Heating & Furnace Services",
    label: "Heating / Furnace Service",
    icon: "flame",
    image: heating,
    imageAlt: "Outdoor heat pump unit beside a brick home",
    summary: "Heating system troubleshooting, furnace service and repair.",
    intro:
      "North Mississippi winters can turn cold fast. Whether your furnace won't light, your heat pump is running constantly or the house just won't warm up, we'll find the cause and get your heat working again.",
    signs: [
      "No heat, or the system won't turn on",
      "Heat that runs but never reaches the set temperature",
      "Short cycling — turning on and off frequently",
      "Cold rooms or uneven heating",
      "Strange smells or noises when the heat starts",
    ],
    approach: [
      "Check the thermostat, power and system controls",
      "Inspect the furnace or heat pump components",
      "Explain what's wrong and what it will take to fix",
      "Repair and confirm the system is heating properly",
    ],
    seoTitle: "Heating & Furnace Repair in New Albany, MS",
    seoDescription:
      "Furnace or heat pump not keeping you warm? Gray Heating and Air LLC provides heating troubleshooting and furnace repair in New Albany, MS. Call (662) 317-9930.",
    source: "facebook",
  },
  {
    slug: "maintenance",
    title: "HVAC Maintenance",
    label: "HVAC Maintenance / Tune-Up",
    icon: "clipboard",
    image: maintenance,
    imageAlt: "Outdoor air conditioning unit mounted beside a building",
    summary:
      "Preventive system inspections and maintenance to support efficient operation.",
    intro:
      "Routine maintenance helps your heating and cooling equipment run the way it should and can catch small problems before they turn into breakdowns. A seasonal check before summer and winter is a smart habit for any system.",
    signs: [
      "It's been a year or more since your last service",
      "You're heading into peak cooling or heating season",
      "The system seems louder or less effective than before",
      "You've just moved into a home with unknown service history",
    ],
    approach: [
      "Inspect indoor and outdoor equipment",
      "Check electrical connections, controls and airflow",
      "Clean and service components as needed",
      "Point out anything that needs attention",
    ],
    seoTitle: "HVAC Maintenance & Tune-Ups in New Albany, MS",
    seoDescription:
      "Keep your heating and air running efficiently. Gray Heating and Air LLC offers preventive HVAC maintenance in New Albany, MS. Schedule service today.",
    source: "facebook",
  },
  {
    slug: "refrigerant-leak-repair",
    title: "Refrigerant Leak Repair",
    label: "Refrigerant Leak Repair",
    icon: "droplets",
    image: refrigerant,
    imageAlt: "Condenser fans and refrigerant piping on HVAC equipment",
    summary:
      "Diagnose and repair refrigerant line issues where applicable.",
    intro:
      "Low refrigerant isn't something an air conditioner \"uses up\" — it usually means there's a leak. Simply adding more doesn't fix the problem. We look for where the system is losing refrigerant and talk with you about the right repair.",
    signs: [
      "AC runs but the air isn't cold",
      "Hissing or bubbling sounds near the unit or lines",
      "Ice forming on the refrigerant lines or coil",
      "System needed refrigerant added before",
    ],
    approach: [
      "Check system pressures and performance",
      "Locate the source of the leak where possible",
      "Explain repair options for the line or component",
      "Repair, recharge and verify cooling",
    ],
    seoTitle: "Refrigerant Leak Repair in New Albany, MS",
    seoDescription:
      "AC blowing warm air or freezing up? Gray Heating and Air LLC diagnoses and repairs refrigerant leaks in New Albany, MS. Call (662) 317-9930.",
    source: "brief",
  },
  {
    slug: "duct-insulation",
    title: "HVAC Duct & Insulation Services",
    label: "Duct / Insulation Service",
    icon: "wind",
    image: ductwork,
    imageAlt: "Flexible HVAC ductwork running through a ceiling space",
    summary:
      "Address ductwork and insulation needs that affect HVAC system efficiency.",
    intro:
      "Even good equipment struggles when conditioned air is lost before it reaches your rooms. Damaged, disconnected or poorly insulated ductwork can leave rooms uncomfortable and make the system work harder than it should.",
    signs: [
      "Weak airflow from some vents",
      "Rooms that are always hotter or colder than the rest",
      "Dust buildup or visible duct damage",
      "Sweating ducts or condensation in the attic or crawlspace",
    ],
    approach: [
      "Look at accessible ductwork and connections",
      "Check for airflow problems and damaged insulation",
      "Recommend repairs that address the cause",
      "Complete the work you approve",
    ],
    seoTitle: "HVAC Duct & Insulation Services in New Albany, MS",
    seoDescription:
      "Uneven temperatures or weak airflow? Gray Heating and Air LLC addresses HVAC ductwork and insulation issues in New Albany, MS.",
    source: "brief",
  },
  {
    slug: "commercial-hvac",
    title: "Commercial HVAC Services",
    label: "Commercial HVAC",
    icon: "building",
    image: commercial,
    imageAlt: "HVAC technicians working among rooftop condensing units",
    summary: "Heating and cooling solutions for commercial properties.",
    intro:
      "Your customers and employees notice when the building is too hot or too cold. We help local businesses keep their heating and cooling equipment running, with service that respects your schedule and your operation.",
    signs: [
      "Uncomfortable temperatures in your shop, office or store",
      "Equipment that runs constantly or cycles off",
      "Rising utility costs",
      "No regular maintenance schedule for your units",
    ],
    approach: [
      "Discuss your building, equipment and business hours",
      "Troubleshoot and service heating and cooling equipment",
      "Explain findings and options clearly",
      "Plan repairs or replacements around your operation",
    ],
    seoTitle: "Commercial HVAC Services in New Albany, MS",
    seoDescription:
      "Heating and cooling service for New Albany, MS businesses. Contact Gray Heating and Air LLC for commercial HVAC repair, maintenance and installation.",
    source: "brief",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** Options shown in the service request form. */
export const requestServiceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.label })),
  { value: "estimate", label: "New System Estimate" },
  { value: "other", label: "Something Else / Not Sure" },
];

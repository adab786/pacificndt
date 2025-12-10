import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";
import { Link } from "react-router-dom";

// images
import ultrasonicflawdetectormistakes from "@assets/generated_images/ultrasonic-flaw-detector-mistakes.png";
import ETM5UltrasonicThickenssGuages from "@assets/generated_images/ETM-5-Ultrasonic-Thickenss-Guages-jpg.png";
import MultiscanSR08SRT from "@assets/generated_images/Multiscan-SR-08-SRT.png";
import FAASTPA from "@assets/generated_images/FAAST-PA.png";
import UltrasonicTransducersremovebgpreview from "@assets/generated_images/Ultrasonic_Transducers-removebg-preview.png";
import Sliro25 from "@assets/generated_images/Sliro-25.png";

// Area_Monitors_Radiation_Safety_Equipment_EECI
import amrse from "../../public/Area_Monitors_Radiation_Safety_Equipment_EECI/10001.png";

//Component_Testing_Quality_Assessment_of_Components_EECI

import ctqace from "../../public/Component_Testing_Quality_Assessment_of_Components_EECI/10001.jpg";

// Mobile_Power_Units_Portable_NDT_Solutions_EECI

import mpu from "../../public/Mobile_Power_Units_Portable_NDT_Solutions_EECI/10001.webp";

// MPI_Yokes_Electromagnetic_Yokes_Magnetic_Particle_Inspection_Tools_EECI

import myemypit from "../../public/MPI_Yokes_Electromagnetic_Yokes_Magnetic_Particle_Inspection_Tools_EECI/10001.jpg";

// Radiography_Accessories_NDT_Radiographic_Equipment_EECI

import randa from "../../public/Radiography_Accessories_NDT_Radiographic_Equipment_EECI/10001.png";

const categories = [
  {
    id: "UltrasonicFlawDetectors",
    name: translations.categories.UltrasonicFlawDetectors,
    to: "/category/ultrasonic-flaw-detectors",
    image: ultrasonicflawdetectormistakes,
  },
  {
    id: "UltrasonicThicknessGauges",
    name: translations.categories.UltrasonicThicknessGauges,
    to: "/category/ultrasonic-thickness-gauges",
    image: ETM5UltrasonicThickenssGuages,
  },
  {
    id: "UltrasonicRailwaySolutions",
    name: translations.categories.UltrasonicRailwaySolutions,
    to: "/category/ultrasonic-railway-solutions",
    image: MultiscanSR08SRT,
  },
  {
    id: "PhasedArraySolutions",
    name: translations.categories.PhasedArraySolutions,
    to: "/category/phased-array-solutions",
    image: FAASTPA,
  },
  {
    id: "UltrasonicTransducersAndAccessories",
    name: translations.categories.UltrasonicTransducersAndAccessories,
    to: "/category/ultrasonic-transducers-accessories",
    image: UltrasonicTransducersremovebgpreview,
  },
  {
    id: "UltrasonicRotarySolutions",
    name: translations.categories.UltrasonicRotarySolutions,
    to: "/category/ultrasonic-rotary-solutions",
    image: Sliro25,
  },
  {
    id: "AreaMonitorsRadiationSafetyEquipmentEECI",
    name: "Area Monitors & Radiation Safety Equipment EECI",
    to: "/category/area-monitors-radiation-safety-equipment-eeci",
    image: amrse,
  },
  {
    id: "ComponentTestingQualityAssessmentofComponentsEECI",
    name: "Component Testing & Quality Assessment of Components EECI",
    to: "/category/component-testing-quality-assessment-of-components-eeci",
    image: ctqace,
  },
  {
    id: "MobilePowerUnitsPortableNDTSolutionsEECI",
    name: "Mobile Power Units & Portable NDT Solutions EECI",
    to: "/category/mobile-power-units-portable-ndt-solutions-eeci",
    image: mpu,
  },
  {
    id: "MPI_Yokes_Electromagnetic_Yokes_Magnetic_Particle_Inspection_Tools_EECI",
    name: "MPI Yokes, Electromagnetic Yokes & Magnetic Particle Inspection Tools EECI",
    to: "/category/mpi-yokes-electromagnetic-yokes-magnetic-particle-inspection-tools-eeci",
    image: myemypit,
  },
  {
    id: "RadiographyAccessoriesNDT_RadiographicEquipmentEECI",
    name: "Radiography Accessories & NDT Radiographic Equipment EECI",
    to: "/category/radiography-accessories-ndt-radiographic-equipment-eeci",
    image: randa,
  },
];

export function CategoryGrid() {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          data-testid="text-categories-title"
        >
          {t(translations.categories.title)}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={category.to}
              className="group relative aspect-square overflow-hidden rounded-lg bg-card hover-elevate active-elevate-2 border border-card-border"
              data-testid={`button-category-${category.id}`}
            >
              <img
                src={category.image}
                alt={t(category.name)}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 flex items-end p-4">
                <h3
                  className="text-white font-semibold text-lg"
                  data-testid={`text-category-${category.id}`}
                >
                  {t(category.name)}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

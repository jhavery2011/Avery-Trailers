type Step = {
  id: number;
  title: string;
  shortDesc: string;
  details: string;
};

export const steps: Step[] = [
  {
    id: 1,
    title: "Choose Your Model",
    shortDesc: "Pick from our range of buildings & barns",
    details:
      "Select the perfect model from our wide variety of styles and sizes tailored to your needs.",
  },
  {
    id: 2,
    title: "Customize",
    shortDesc: "Make it yours with options and finishes",
    details:
      "Customize your building with doors, windows, colors, and interior options to fit your vision.",
  },
  {
    id: 3,
    title: "Built Locally",
    shortDesc: "Crafted with care nearby",
    details:
      "Your building is constructed locally by skilled craftsmen using high-quality materials.",
  },
  {
    id: 4,
    title: "Delivered to Your Site",
    shortDesc: "Fast and safe delivery",
    details:
      "We deliver and install your building right at your site with care and professionalism.",
  },
];

export interface SectionMeta {
  id: string;
  number: string;
  title: string;
  navLabel: string;
}

export const sections: SectionMeta[] = [
  { id: "hero", number: "", title: "Developer Playground", navLabel: "Home" },
  { id: "skyscraper", number: "01", title: "The Tools vs. The Skyscraper", navLabel: "Skyscraper" },
  { id: "blueprint", number: "02", title: "The Agentic Enterprise Blueprint", navLabel: "Blueprint" },
  { id: "myth-diy", number: "03", title: "Myth: DIY is Just Cheap API Calls", navLabel: "DIY myth" },
  { id: "playground", number: "04", title: "The Developer Playground", navLabel: "Playground" },
  { id: "renting", number: "05", title: "Renting vs. Owning", navLabel: "Rent vs own" },
];

/**
 * Local mock data used while `USE_MOCKS` is on. Mirrors the demo content the
 * screens currently render so the UI works before the backend is live.
 */
import type {
  DiagnosticReport,
  Listing,
  MarketInsight,
  Processor,
  Specimen,
} from "./types";

export const MOCK_SPECIMENS: Specimen[] = [
  {
    id: "cassava",
    label: "Mosaic Cassava",
    crop: "Cassava",
    alt: "Cassava leaf with yellow mosaic spots",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB5Yobq64JlqxiPfY61QCe35frLqI8hcjR-yJB54Y1cxrUMmXBAjGsqaAo5niGvMso9gGXvXzrP8NpZkXcHmV_maMLQZFseP_5xRx_lssNvfCq4HvHsh63418ju4MPL0_DBZibQ-qaEkfyq43dF0-9t1Uhb942S7bIRalH_UBChUOrRwMEz25iqJR49A2ikVUPUlJKjjaZAbOYp4nqFcJlRXQziMYm-YnaN2VYwL64DPnyuWMiaRlmy_tCbKZbX5vQmdLvyXPL5Uu10",
  },
  {
    id: "cocoa",
    label: "Swollen Cocoa",
    crop: "Cocoa",
    alt: "Swollen cocoa pod with reddish streaks",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD0qp4h5MUaz9dxd3QOpvNTK0fy4FPZtJz0a52fp2Ds4CywJhaxrkftHc3r6cO95e6XrV5isudSJ-RAoRXD69gcg0CuQnA6xQWXRNBpgoIPPAPbvgRsYw5O29fhTqHaaL2MdFM9FrUCpjVK_S45xR6M_faiOZ3aKCRH17SeVzX-xbS9WPpUlzTy1I-7N4aM1jzIqh-pbRzr85DvzhkTQEzIBsxLhipgQ01PYU01XTgU4NHMCpsPuuL-G5te0fHFJcXCa0fwKh4gtfev",
  },
  {
    id: "mango",
    label: "Anthracnose Mango",
    crop: "Mango",
    alt: "Mango fruit with anthracnose black spots",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA49YfD6bWhQEGa6qsVR6r4_a4-fLVOE4kbw79vWZIdkd0xD7wtsjFcNLp9GBE_Cx9WRscfsVevyZJIGH_4RWaGanxSZ2GOs57LvLeZoZNBYaukkfZ9Q-z5avhdK47tv3w3Zvzat-rfcdjE7kGKPd7lXjrv-CWL6BRguDdjk2IxvXgh4Dok3OQlA-aISViyhOH6p9FeaeNlVzPIU3ITS5a1hrZq0Z0o-4YTPi-UK6MhAZuMPQF4p55luW5o-l6-2tt3nb1cxY1-fTpP",
  },
  {
    id: "pineapple",
    label: "Healthy Pineapple",
    crop: "Pineapple",
    alt: "Clean, vibrant green pineapple illustration",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA_G0IQCvQA0nzowhh7Zv_y7GDLjAi7Kj6NQfq2hOhSyLW3y-DRPfHVkhFGSqAzqfKphW1fdt7lzKSWAyrSzIZ0fK9bgQXjLRRYt0GCxHYBck7fHx6l5M3JM4LfPffeyLs_OHU0KKmzFNRi03XZCIGThJxy6vQjTPzIlwbPFPqHU4hbuvrv7I_DHgYsXOuu8pjejlqFwEUGL-APiWJgo16ViTyQpFdvtnXhSVguLW08ev-CZ0-VS54zw9UGbHnHTPHwK7u8EIqJ8uBe",
  },
];

export const MOCK_DIAGNOSTIC_REPORT: DiagnosticReport = {
  id: "AG-98241",
  crop: "Cassava",
  status: "infected",
  confidence: 0.94,
  mode: "cloud",
  pathogen: {
    name: "Cassava Mosaic Geminivirus (CMG)",
    code: "CMG",
    description:
      "Typical symptoms include mosaic patterns, leaf distortion, and stunted plant growth resulting in significant yield loss.",
  },
  treatments: [
    {
      id: "organic",
      kind: "organic",
      label: "Organic Treatment",
      description:
        "Remove and destroy infected plants, use virus-free cuttings, and introduce whitefly biological controls such as neem-based sprays.",
    },
    {
      id: "chemical",
      kind: "chemical",
      label: "Chemical Treatment",
      description:
        "Apply targeted systemic insecticides to control whitefly vectors and limit secondary spread across the plot.",
    },
  ],
  createdAt: new Date().toISOString(),
};

export const MOCK_PROCESSORS: Processor[] = [
  {
    id: "blue-skies",
    name: "Blue Skies Ltd",
    location: "Nsawam, Eastern Region",
    region: "Eastern",
    tags: ["MANGO", "PINEAPPLE"],
    matched: true,
    capacity: "500 Tons/Month",
    acceptedGrade: "A1 & Export",
    procurementOfficer: {
      id: "kwame",
      name: "Kwame Mensah",
      online: true,
    },
  },
  {
    id: "caltech",
    name: "Caltech Ventures",
    location: "Ho, Volta Region",
    region: "Volta",
    tags: ["CASSAVA", "STARCH"],
    capacity: "300 Tons/Month",
    acceptedGrade: "A1 & Export",
  },
  {
    id: "hpw",
    name: "HPW Fresh & Dry",
    location: "Adeiso",
    region: "Eastern",
    tags: ["TROPICAL FRUIT", "COCONUT"],
  },
  {
    id: "cpc",
    name: "CPC Tema",
    location: "Tema Industrial Area",
    region: "Greater Accra",
    tags: ["COCOA", "BUTTER"],
  },
];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: "cassava",
    crop: "Cassava",
    quantityKg: 500,
    region: "Eastern",
    status: "matching_buyers",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCNr5kl_vaaGuBItmws2GmiXmPUfKA8Knx6xd9dNl1kUfCGcuMGRwhmN6JN4pL87bDKmreYqsL_X7_l_YbH60d-1TE_cE_nYSi3adSagM3YhQbe9vbZenpkJtrRbp-rEBo9Atwo9xYL2M5gRrQJcbBgIbdVcrSyZh-fWh7OLoDq1u9MKmKC-ErjFGhImYzHU8Rzf8Z1cvANVclugXkl_PNMSZ6Jt52xbdHrQmHS-y4jePY_wEVVQkzbzbYQtoot4RVhkYQzG0MN7xRQ",
    createdAt: new Date().toISOString(),
  },
  {
    id: "cocoa",
    crop: "Cocoa",
    quantityKg: 1200,
    region: "Ashanti",
    status: "offer_negotiated",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBeM6tX2ysmIsL_QdinxPvuku_1iieDCx5RD_aFCCnJff5TSsN2nZdfvrvMdIvsojkbsmarZBuHcNacJL8_h-f5_Ck_eSf6oKUAsoLxkLqMigam_I0PP1gjzQfP_Z5rCdpx_wAmxD9vnvXOihvsizGnc7kMUyK6DxKbrSalVJMnaYzMaUlf2NQEK7A47yVJo-Wo09dDG5Qxw4VrmK0p6CZxP108zfCjyiqfOQURcKJYf2uvfcVq9SXZUTAAe62r1PWn-aYv2WqqQXv3",
    createdAt: new Date().toISOString(),
  },
  {
    id: "maize",
    crop: "Maize",
    quantityKg: 800,
    region: "Volta",
    status: "awaiting_offers",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBu_orLrXfEDup_ijLxdun54YYXFiLGKY7i1cQCgMYBV2ZQscHQY2vN68LNmUKuUVxGvLI5UBBXAfhhCBqiaBdnhXfdBWoaBLS9OIdpPUM3Lk5bA7qYF0N1lXsn8eD7Fr4wf6Ae975EckewQMCeApxzAfLvQoGwtyFPEsJSBDB-Np9gxG1UzAganmDeeBEHlFVWyHxH1so0wfTeNETbQyC2i3JkWCShafBGihdMtFztALUFjt2VfyKIXkycs6yp5u2fGHciuuddR6CE",
    createdAt: new Date().toISOString(),
  },
];

export const MOCK_MARKET_INSIGHT: MarketInsight = {
  id: "heatmap-cassava-eastern",
  title: "Market Heatmap",
  message: "Demand for Cassava in Eastern region is up 12% this week.",
  crop: "Cassava",
  region: "Eastern",
  changePct: 12,
};

export const MOCK_REGIONS = [
  "Eastern",
  "Volta",
  "Ashanti",
  "Greater Accra",
  "Northern",
];

/** Small helper so mock calls feel async like the real network. */
export function delay<T>(value: T, ms = 400): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

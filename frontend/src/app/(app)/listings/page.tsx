"use client";

import { Icon } from "@/components/icon";

type Offer = {
  id: string;
  title: string;
  region: string;
  img: string;
  alt: string;
  status: string;
  statusClass: string;
  action: { icon: string; label: string };
};

const OFFERS: Offer[] = [
  {
    id: "cassava",
    title: "500kg Cassava",
    region: "Eastern Region",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNr5kl_vaaGuBItmws2GmiXmPUfKA8Knx6xd9dNl1kUfCGcuMGRwhmN6JN4pL87bDKmreYqsL_X7_l_YbH60d-1TE_cE_nYSi3adSagM3YhQbe9vbZenpkJtrRbp-rEBo9Atwo9xYL2M5gRrQJcbBgIbdVcrSyZh-fWh7OLoDq1u9MKmKC-ErjFGhImYzHU8Rzf8Z1cvANVclugXkl_PNMSZ6Jt52xbdHrQmHS-y4jePY_wEVVQkzbzbYQtoot4RVhkYQzG0MN7xRQ",
    alt: "Freshly harvested cassava roots",
    status: "Matching Buyers",
    statusClass: "bg-primary/15 text-primary border-primary/20",
    action: { icon: "visibility", label: "View Matches" },
  },
  {
    id: "cocoa",
    title: "1.2 Tons Cocoa",
    region: "Ashanti Region",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeM6tX2ysmIsL_QdinxPvuku_1iieDCx5RD_aFCCnJff5TSsN2nZdfvrvMdIvsojkbsmarZBuHcNacJL8_h-f5_Ck_eSf6oKUAsoLxkLqMigam_I0PP1gjzQfP_Z5rCdpx_wAmxD9vnvXOihvsizGnc7kMUyK6DxKbrSalVJMnaYzMaUlf2NQEK7A47yVJo-Wo09dDG5Qxw4VrmK0p6CZxP108zfCjyiqfOQURcKJYf2uvfcVq9SXZUTAAe62r1PWn-aYv2WqqQXv3",
    alt: "Pile of organic cocoa beans",
    status: "Offer Negotiated",
    statusClass: "bg-tertiary/15 text-tertiary border-tertiary/20",
    action: { icon: "payments", label: "Review Terms" },
  },
  {
    id: "maize",
    title: "800kg Maize",
    region: "Volta Region",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBu_orLrXfEDup_ijLxdun54YYXFiLGKY7i1cQCgMYBV2ZQscHQY2vN68LNmUKuUVxGvLI5UBBXAfhhCBqiaBdnhXfdBWoaBLS9OIdpPUM3Lk5bA7qYF0N1lXsn8eD7Fr4wf6Ae975EckewQMCeApxzAfLvQoGwtyFPEsJSBDB-Np9gxG1UzAganmDeeBEHlFVWyHxH1so0wfTeNETbQyC2i3JkWCShafBGihdMtFztALUFjt2VfyKIXkycs6yp5u2fGHciuuddR6CE",
    alt: "Bright yellow maize kernels",
    status: "Awaiting Offers",
    statusClass:
      "bg-on-surface-variant/15 text-on-surface-variant border-on-surface-variant/20",
    action: { icon: "rocket", label: "Boost Listing" },
  },
];

const REGIONS = ["Eastern", "Volta", "Ashanti", "Greater Accra", "Northern"];

export default function ListingsPage() {
  return (
    <div className="px-container-padding-mobile md:px-container-padding-desktop mt-stack-md space-y-stack-lg pt-6">
      {/* Welcome */}
      <section>
        <p className="text-primary font-metadata-tag uppercase tracking-widest mb-1">
          Marketplace Ecosystem
        </p>
        <h2 className="text-headline-lg-mobile font-headline-lg-mobile text-on-surface">
          Active Listings
        </h2>
      </section>

      {/* Create listing form */}
      <section className="glass-panel rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Icon name="add_business" className="text-6xl" />
        </div>
        <h3 className="text-body-lg font-bold text-primary mb-6 flex items-center gap-2">
          <Icon name="edit_note" className="text-xl" />
          New Listing Offer
        </h3>
        <form
          className="space-y-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant">
                Crop Type
              </label>
              <input
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                placeholder="e.g. Cassava"
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant">
                Variety
              </label>
              <input
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                placeholder="e.g. Bankye"
                type="text"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant">
                Harvest Qty (kg)
              </label>
              <input
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                placeholder="500"
                type="number"
              />
            </div>
            <div className="space-y-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant">
                Region
              </label>
              <select className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none">
                {REGIONS.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            className="w-full bg-primary-container text-on-primary-container font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all mt-4"
            type="submit"
          >
            <span>Publish Listing Offer</span>
            <Icon name="rocket_launch" />
          </button>
        </form>
      </section>

      {/* Live offers */}
      <section className="space-y-4">
        <div className="flex justify-between items-end px-2">
          <h3 className="text-body-lg font-bold text-on-surface">
            Your Live Offers
          </h3>
          <span className="text-label-sm font-label-sm text-on-surface-variant">
            {OFFERS.length} Active
          </span>
        </div>

        {OFFERS.map((offer) => (
          <div key={offer.id} className="glass-panel rounded-3xl p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-surface-container-highest">
                  <img
                    className="w-full h-full object-cover"
                    alt={offer.alt}
                    src={offer.img}
                  />
                </div>
                <div>
                  <h4 className="text-body-md font-bold text-on-surface">
                    {offer.title}
                  </h4>
                  <p className="text-label-sm font-label-sm text-on-surface-variant flex items-center gap-1">
                    <Icon name="location_on" className="text-xs" />
                    {offer.region}
                  </p>
                </div>
              </div>
              <span
                className={`text-metadata-tag px-3 py-1 rounded-full border ${offer.statusClass}`}
              >
                {offer.status}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="flex-1 bg-surface-container-highest/50 border border-outline-variant text-on-surface text-label-sm font-bold py-3 rounded-xl hover:bg-surface-container-highest transition-all flex items-center justify-center gap-2"
              >
                <Icon name={offer.action.icon} className="text-sm" />
                {offer.action.label}
              </button>
              <button
                type="button"
                className="w-12 h-12 flex items-center justify-center border border-outline-variant rounded-xl text-on-surface-variant hover:text-primary transition-colors"
              >
                <Icon name="edit" />
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Insights */}
      <section className="glass-panel rounded-3xl p-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
            <Icon name="trending_up" className="text-primary" />
          </div>
          <div>
            <h4 className="text-body-md font-bold text-on-surface">
              Market Heatmap
            </h4>
            <p className="text-label-sm font-label-sm text-on-surface-variant">
              Demand for Cassava in Eastern region is up 12% this week.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

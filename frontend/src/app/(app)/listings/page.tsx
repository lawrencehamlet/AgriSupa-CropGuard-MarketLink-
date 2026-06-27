"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/icon";
import { Skeleton } from "@/components/skeleton";
import { api } from "@/lib/api";
import type { Listing, ListingStatus } from "@/lib/api";

type UiListing = Listing & { pending?: boolean };

const STATUS_DISPLAY: Record<
  ListingStatus,
  { label: string; className: string; action: { icon: string; label: string } }
> = {
  matching_buyers: {
    label: "Matching Buyers",
    className: "bg-primary/15 text-primary border-primary/20",
    action: { icon: "visibility", label: "View Matches" },
  },
  offer_negotiated: {
    label: "Offer Negotiated",
    className: "bg-tertiary/15 text-tertiary border-tertiary/20",
    action: { icon: "payments", label: "Review Terms" },
  },
  awaiting_offers: {
    label: "Awaiting Offers",
    className:
      "bg-on-surface-variant/15 text-on-surface-variant border-on-surface-variant/20",
    action: { icon: "rocket", label: "Boost Listing" },
  },
  sold: {
    label: "Sold",
    className: "bg-primary/15 text-primary border-primary/20",
    action: { icon: "check_circle", label: "View Receipt" },
  },
  expired: {
    label: "Expired",
    className:
      "bg-on-surface-variant/15 text-on-surface-variant border-on-surface-variant/20",
    action: { icon: "refresh", label: "Relist" },
  },
};

function formatQty(kg: number) {
  return kg >= 1000 ? `${(kg / 1000).toFixed(kg % 1000 === 0 ? 0 : 1)} Tons` : `${kg}kg`;
}

function formatRegion(region: string) {
  return /region|accra/i.test(region) ? region : `${region} Region`;
}

export default function ListingsPage() {
  const [offers, setOffers] = useState<UiListing[]>([]);
  const [regions, setRegions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [crop, setCrop] = useState("");
  const [variety, setVariety] = useState("");
  const [quantity, setQuantity] = useState("");
  const [region, setRegion] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [listings, regionList] = await Promise.all([
          api.listings.listListings(),
          api.listings.listRegions(),
        ]);
        if (!active) return;
        setOffers(listings);
        setRegions(regionList);
        setRegion((r) => r || regionList[0] || "");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!crop.trim() || !quantity) return;

    const tempId = `temp_${Date.now()}`;
    const optimistic: UiListing = {
      id: tempId,
      crop: crop.trim(),
      variety: variety.trim() || undefined,
      quantityKg: Number(quantity),
      region: region || regions[0] || "Eastern",
      status: "awaiting_offers",
      createdAt: new Date().toISOString(),
      pending: true,
    };

    // Optimistically show the new listing instantly.
    setOffers((prev) => [optimistic, ...prev]);
    setSubmitting(true);
    setError(null);
    const snapshot = { crop, variety, quantity };
    setCrop("");
    setVariety("");
    setQuantity("");

    try {
      const saved = await api.listings.createListing({
        crop: optimistic.crop,
        variety: optimistic.variety,
        quantityKg: optimistic.quantityKg,
        region: optimistic.region,
      });
      setOffers((prev) => prev.map((o) => (o.id === tempId ? saved : o)));
    } catch {
      // Roll back the optimistic insert and restore the form.
      setOffers((prev) => prev.filter((o) => o.id !== tempId));
      setCrop(snapshot.crop);
      setVariety(snapshot.variety);
      setQuantity(snapshot.quantity);
      setError("Couldn't publish your listing. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    const previous = offers;
    // Optimistically remove.
    setOffers((prev) => prev.filter((o) => o.id !== id));
    try {
      await api.listings.deleteListing(id);
    } catch {
      setOffers(previous);
      setError("Couldn't remove that listing.");
    }
  }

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
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant">
                Crop Type
              </label>
              <input
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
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
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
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
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                placeholder="500"
                type="number"
              />
            </div>
            <div className="space-y-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant">
                Region
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none"
              >
                {regions.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <p className="text-label-sm text-error flex items-center gap-2">
              <Icon name="error" className="text-sm" />
              {error}
            </p>
          )}

          <button
            disabled={submitting}
            className="w-full bg-primary-container text-on-primary-container font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all mt-4 disabled:opacity-70 disabled:active:scale-100"
            type="submit"
          >
            {submitting ? (
              <>
                <Icon name="progress_activity" className="animate-spin" />
                <span>Publishing…</span>
              </>
            ) : (
              <>
                <span>Publish Listing Offer</span>
                <Icon name="rocket_launch" />
              </>
            )}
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
            {loading ? "Loading…" : `${offers.length} Active`}
          </span>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="glass-panel rounded-3xl p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex gap-4">
                    <Skeleton className="w-14 h-14 rounded-2xl" />
                    <div className="space-y-2">
                      <Skeleton className="w-32 h-4" />
                      <Skeleton className="w-24 h-3" />
                    </div>
                  </div>
                  <Skeleton className="w-24 h-6 rounded-full" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="flex-1 h-11 rounded-xl" />
                  <Skeleton className="w-12 h-11 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          offers.map((offer) => {
            const display = STATUS_DISPLAY[offer.status];
            return (
              <div
                key={offer.id}
                className={`glass-panel rounded-3xl p-5 space-y-4 transition-opacity ${
                  offer.pending ? "opacity-60" : "animate-fade-in-up"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden bg-surface-container-highest flex items-center justify-center">
                      {offer.imageUrl ? (
                        <img
                          className="w-full h-full object-cover"
                          alt={offer.crop}
                          src={offer.imageUrl}
                        />
                      ) : (
                        <Icon name="grass" className="text-primary text-2xl" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-body-md font-bold text-on-surface">
                        {formatQty(offer.quantityKg)} {offer.crop}
                      </h4>
                      <p className="text-label-sm font-label-sm text-on-surface-variant flex items-center gap-1">
                        <Icon name="location_on" className="text-xs" />
                        {formatRegion(offer.region)}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-metadata-tag px-3 py-1 rounded-full border flex items-center gap-1.5 ${display.className}`}
                  >
                    {offer.pending && (
                      <Icon name="progress_activity" className="animate-spin text-xs" />
                    )}
                    {offer.pending ? "Publishing…" : display.label}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={offer.pending}
                    className="flex-1 bg-surface-container-highest/50 border border-outline-variant text-on-surface text-label-sm font-bold py-3 rounded-xl hover:bg-surface-container-highest transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Icon name={display.action.icon} className="text-sm" />
                    {display.action.label}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(offer.id)}
                    disabled={offer.pending}
                    className="w-12 h-12 flex items-center justify-center border border-outline-variant rounded-xl text-on-surface-variant hover:text-error hover:border-error/40 transition-colors disabled:opacity-50"
                  >
                    <Icon name="delete" />
                  </button>
                </div>
              </div>
            );
          })
        )}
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

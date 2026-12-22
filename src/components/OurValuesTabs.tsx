import { useState } from "react";

interface ImageData {
  src: string;
  alt: string;
}

interface SDGItem {
  image: ImageData;
  content: string;
}

interface OurValuesProps {
  craftedOne: ImageData;
  craftedTwo: ImageData;
  sdg: SDGItem[];
  purposeOne: ImageData;
  purposeTwo: ImageData;
}

type TabKey = "crafted" | "pillars" | "purpose";

const tabStyles: Record<TabKey, string> = {
  crafted: "bg-green text-pure-white border-green",
  pillars: "bg-blue text-pure-white border-blue",
  purpose: "bg-orange text-pure-white border-orange",
};

export default function OurValues({
  craftedOne,
  craftedTwo,
  sdg,
  purposeOne,
  purposeTwo,
}: OurValuesProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("crafted");

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: "crafted", label: "crafted" },
    { key: "pillars", label: "4" },
    { key: "purpose", label: "purpose" },
  ];

  return (
    <div className="col-span-12 flex flex-col gap-custom-m-l items-center">
      <div
        className="flex gap-custom-s"
        role="tablist"
        aria-label="Our values tabs">
        {tabs.map(({ key, label }) => {
          const isSelected = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(key)}
              className={[
                "cursor-pointer py-custom-xs px-custom-s border-2 rounded-2xl font-display text-heading-small transition-all duration-200",
                isSelected
                  ? `${tabStyles[key]} shadow-sm`
                  : "border-gray-300 bg-transparent text-muted-moss hover:bg-forest-shadow/10",
              ].join(" ")}>
              {label}
            </button>
          );
        })}
      </div>

      <div className="py-custom-s-m w-full">
        {activeTab === "crafted" && (
          <div className="grid grid-cols-12 auto-rows-auto gap-x-custom-m-l gap-y-custom-xl items-start justify-center max-md:flex max-md:flex-col max-md:items-center">
            <div className="col-span-6 col-end-10 row-span-1 row-end-2 font-body font-bold text-body-normal max-w-text-body-normal text-center text-deep-pine-charcoal">
              Every product is developed with thoughtful design, efficient
              process to minimize waste, and long-term value in mind.
            </div>
            <div className="col-span-6 col-end-7 row-end-3 flex gap-custom-s max-md:items-center max-lg:flex-col">
              <img
                src={craftedOne.src}
                alt={craftedOne.alt}
                loading="lazy"
                className="flex lg:w-full lg:h-auto w-40 h-40 aspect-square object-cover object-center rounded-xl"
              />
              <div className="flex flex-col gap-custom-2xs">
                <span className="font-body font-bold text-body-large text-green">
                  One-way in, one-way out
                </span>
                <span className="font-body font-normal text-body-normal max-w-text-body-normal text-muted-moss">
                  Every piece of plastic waste that enters our workshop must
                  leave as a useful and impactful products aligned with our
                  roots in circularity and sustainability.
                </span>
              </div>
            </div>
            <div className="col-span-6 col-end-13 row-end-3 flex gap-custom-s max-md:items-center max-lg:flex-col">
              <img
                src={craftedTwo.src}
                alt={craftedTwo.alt}
                loading="lazy"
                className="flex lg:w-full lg:h-auto w-40 h-40 aspect-square object-cover object-center rounded-xl"
              />
              <div className="flex flex-col gap-custom-2xs">
                <span className="font-body font-bold text-body-large text-green">
                  Efficient in-house process
                </span>
                <span className="font-body font-normal text-body-normal max-w-text-body-normal text-muted-moss">
                  Our product design and essential goods are created
                  efficiently, less waste, and easy to assemble. Because from
                  one product, it can be reused, repaired, and recycled — this
                  is how our circular system works.
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "pillars" && (
          <div className="grid grid-cols-12 auto-rows-auto gap-x-custom-m-l gap-y-custom-xl items-start justify-center max-sm:grid-cols-2">
            <div className="col-span-6 col-end-10 row-span-1 row-end-2 font-body font-bold text-body-normal max-w-text-body-normal text-center text-deep-pine-charcoal max-md:col-span-12 max-sm:col-span-2 max-sm:row-end-2">
              Our missions are based on these four sustainability pillars.
            </div>
            {sdg.map(({ image, content }) => (
              <div
                key={image.src}
                className="col-span-3 row-span-1 row-end-3 flex flex-col gap-custom-s max-sm:col-span-1 max-sm:row-span-1">
                <img
                  className="aspect-square object-cover object-center rounded-xl"
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                />
                <span className="font-body font-normal text-body-normal max-w-text-body-normal text-muted-moss max-md:text-body-small max-md:max-w-text-body-small text-justify max-lg:break-all">
                  {content}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "purpose" && (
          <div className="grid grid-cols-12 auto-rows-auto gap-x-custom-m-l gap-y-custom-xl items-start justify-center max-md:flex max-md:flex-col max-md:items-center">
            <div className="col-span-6 col-end-10 row-span-1 row-end-2 font-body font-bold text-body-normal max-w-text-body-normal text-center text-deep-pine-charcoal">
              Every product is contributing small impact towards the problem we
              have stated.
            </div>
            <div className="col-span-6 col-end-7 row-end-3 flex gap-custom-s max-md:items-center max-lg:flex-col">
              <img
                src={purposeOne.src}
                alt={purposeOne.alt}
                loading="lazy"
                className="flex lg:w-full lg:h-auto w-40 h-40 aspect-square object-cover object-center rounded-xl"
              />
              <div className="flex flex-col gap-custom-2xs">
                <span className="font-body font-bold text-body-large text-green">
                  Functional and emotionally valuable
                </span>
                <span className="font-body font-normal text-body-normal max-w-text-body-normal text-muted-moss">
                  Each product is designed to be functional, durable, and
                  emotionally valuable. There's no perfection in every products
                  but there's a story behind every product we craft.
                </span>
              </div>
            </div>
            <div className="col-span-6 col-end-13 row-end-3 flex gap-custom-s max-md:items-center max-lg:flex-col">
              <img
                src={purposeTwo.src}
                alt={purposeTwo.alt}
                loading="lazy"
                className="flex lg:w-full lg:h-auto w-40 h-40 aspect-square object-cover object-center rounded-xl"
              />
              <div className="flex flex-col gap-custom-2xs">
                <span className="font-body font-bold text-body-large text-green">
                  Transparency for impact and awareness
                </span>
                <span className="font-body font-normal text-body-normal max-w-text-body-normal text-muted-moss">
                  Transparency is part of our process. We share our journey to
                  create environmental impact and raise awareness, in order to
                  establish collective responsibility among social & community.
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

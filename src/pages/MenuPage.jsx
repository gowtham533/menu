import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";


const MENU_TABS = ["FOOD", "DRINKS", "BRUNCH"];

const menuData = {
  FOOD: {
    sections: [
      {
        title: "APPETIZERS",
        items: [
          {
            name: "FIRE CRACKER SALMON",
            price: "$16",
            desc: "Broiled Cajun salmon bites – topped with bang bang sauce, red peppers and green chiles",
          },
          {
            name: "LAMB CHOPS",
            price: "$26",
            desc: "Garlic and rosemary marinated lamb chops topped with our signature ground mustard sauce.",
          },
          {
            name: "FRIED RED SNAPPER BITES",
            price: "$18",
            desc: "Deep fried red snapper served with a house made Cajun remoulade.",
          },
        ],
      },
      {
        title: "SALADS",
        subtitle: "Option to add protein",
        items: [
          { name: "HOUSE SALAD WITH BEANS", price: "$06" },
          { name: "CAESAR SALAD", price: "$08" },
        ],
        isCompact: true,
      },
    ],
  },
  DRINKS: {
    sections: [
      {
        title: "COCKTAILS",
        items: [
          { name: "MANGO MOJITO", price: "$12", desc: "Fresh mango, mint, lime, rum and soda." },
          { name: "PASSION PUNCH", price: "$14", desc: "Passion fruit, orange juice, grenadine and vodka." },
          { name: "DARK STORM", price: "$13", desc: "Dark rum, ginger beer, lime juice and bitters." },
        ],
      },
    ],
  },
  BRUNCH: {
    sections: [
      {
        title: "WEEKEND BRUNCH",
        items: [
          { name: "EGGS BENEDICT", price: "$18", desc: "Poached eggs, Canadian bacon, hollandaise on an English muffin." },
          { name: "AVOCADO TOAST", price: "$14", desc: "Smashed avocado, cherry tomatoes, feta and microgreens on sourdough." },
          { name: "FRENCH TOAST", price: "$15", desc: "Thick-cut brioche, maple syrup, fresh berries and whipped cream." },
        ],
      },
    ],
  },
};

const HOURS = [
  { days: "MONDAY – THURSDAY", time: "12 PM – 12 AM" },
  { days: "FRIDAY – SATURDAY", time: "12 PM – 01 AM" },
  { days: "SUNDAY", time: "12 PM – 11 PM" },
];

function Hero() {
  return (
    <div className="relative w-full h-64 md:h-80 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-zinc-900 to-black" />
      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-yellow-900/10 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-yellow-800/10 blur-2xl" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <div className="inline-block border-2 border-yellow-500 px-10 py-3 mb-4">
          <h1 className="text-4xl md:text-5xl font-black tracking-widest text-white uppercase">
            MENU
          </h1>
        </div>
        <p className="text-gray-400 text-sm max-w-md leading-relaxed">
          Please take a look at our menu featuring food, drinks, and brunch. If you'd like to
          place an order, use the{" "}
          <span className="text-yellow-500 font-semibold">Order Online</span> button located
          below the menu.
        </p>
      </div>
    </div>
  );
}

function MenuPage() {
  const [activeTab, setActiveTab] = useState("FOOD");
  const data = menuData[activeTab];

  return (
    <>
      <Header/>
      <Hero />

      <section className="bg-zinc-950 py-14 px-4">
        <div className="max-w-4xl mx-auto">

          {/* Tab Row */}
          <div className="flex justify-center gap-2 mb-12">
            {MENU_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-7 py-2.5 text-xs font-bold tracking-widest border transition-all duration-200 ${
                  activeTab === tab
                    ? "bg-yellow-600 border-yellow-500 text-black"
                    : "border-gray-700 text-gray-400 hover:border-yellow-600 hover:text-yellow-400 bg-transparent"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Menu Sections */}
          {data.sections.map((section) => (
            <div
              key={section.title}
              className={`mb-10 ${
                section.isCompact
                  ? "bg-zinc-900/60 border border-zinc-800 rounded-sm p-6 flex flex-col md:flex-row gap-8 items-start"
                  : "bg-zinc-900/40 border border-zinc-800 rounded-sm p-8 flex flex-col md:flex-row gap-8"
              }`}
            >
              {/* Section Label */}
              <div className="md:w-48 flex-shrink-0">
                {section.isCompact ? (
                  <div className="inline-block bg-yellow-600 text-black font-black text-lg px-5 py-2 tracking-wider">
                    {section.title}
                  </div>
                ) : (
                  <h2 className="text-white font-black text-2xl tracking-widest uppercase leading-tight">
                    {section.title}
                  </h2>
                )}
                {section.subtitle && (
                  <p className="text-gray-500 text-xs mt-2 tracking-wide">{section.subtitle}</p>
                )}
              </div>

              {/* Items */}
              <div className="flex-1 space-y-5">
                {section.items.map((item) => (
                  <div key={item.name} className="border-b border-zinc-800 pb-4 last:border-0 last:pb-0">
                    <div className="flex justify-between items-baseline gap-4">
                      <span className="text-white text-sm font-bold tracking-wider flex-1">
                        {item.name}
                        <span className="inline-block mx-2 text-gray-700">{"·".repeat(20)}</span>
                      </span>
                      <span className="text-white font-bold text-sm flex-shrink-0">{item.price}</span>
                    </div>
                    {item.desc && (
                      <p className="text-gray-500 text-xs mt-1 leading-relaxed italic">{item.desc}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Opening Hours */}
          <div className="mt-12 bg-zinc-900/40 border border-zinc-800 rounded-sm p-8 flex flex-col md:flex-row gap-8 items-start">
            <div className="md:w-48 flex-shrink-0">
              <p className="text-yellow-500 text-xs italic tracking-widest mb-1">Be there on time.</p>
              <h2 className="text-white font-black text-2xl tracking-widest uppercase">OPENING HOURS</h2>
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {HOURS.map((h) => (
                <div key={h.days} className="text-center">
                  <p className="text-gray-400 text-xs tracking-widest mb-1 uppercase">{h.days}</p>
                  <p className="text-yellow-500 font-bold text-sm tracking-wider">{h.time}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
      <Footer/>
    </>
  );
}

export default  MenuPage
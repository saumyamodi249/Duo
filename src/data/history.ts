import type { HistoryItem } from "@/types/history";

export const HISTORY_SECTION_TITLE = "Our history";

export const HISTORY_ITEMS: HistoryItem[] = [
  {
    id: "history-1810",
    year: "1879 - 1810",
    heading:
      "In the early 19th century, Jean-Baptiste Beheyt opened a silversmith workshop in the picturesque town of Poperinge, laying the foundations of the DUO story.",
    paragraphs: [
      "As the workshop gained recognition, Florimond Beheyt expanded the family business by moving to Kortrijk, the commercial centre of the region. There, he took over the historic Paret family workshop, established in 1848, allowing the company to grow while preserving its strong artisanal heritage.",
      "This new chapter marked the beginning of a long tradition of craftsmanship, passion, and dedication to creating timeless jewellery pieces.",
    ],
    desktopAlign: "center",
    stackedImages: {
      primary: {
        src: "/aboutus/history-1810.svg",
        mobileSrc: "/moblie-img/about-history-1810.svg",
        alt: "Historic silversmith workshop 1810 - 1879",
        width: 424,
        height: 429,
        mobileWidth: 309,
        mobileHeight: 313,
      },
      secondary: {
        src: "/aboutus/history-craft.svg",
        alt: "Goldsmith crafting ring by hand",
        width: 165,
        height: 193,
      },
    },
  },
  {
    id: "history-1890",
    year: "1920 - 1890",
    heading:
      "With the arrival of a new generation, the Beheyt family transformed their workshop into a leading name in the jewellery industry.",
    paragraphs: [
      "Louis and Émile Beheyt founded the company “Les Frères Beheyt” and helped shape a true golden era for the business. After spending many years in Paris refining his craftsmanship and creative vision, Louis brought new inspiration and expertise to the company. Together with the commercial talent and visionary mindset of his brother Émile, the family business became a key player in the world of jewellery.",
      "Later, André and Albert Beheyt, sons of Louis, joined the company after completing their training in Germany and Great Britain. Carrying forward the family legacy, they successfully led the business for many years while continuing to strengthen its reputation for quality and craftsmanship.",
    ],
    desktopAlign: "center",
    desktopRightImage: {
      src: "/aboutus/history-1890.svg",
      alt: "Les Frères Beheyt workshop desk 1890 - 1920",
      width: 424,
      height: 300,
      wrapperClassName: "hidden w-full shrink-0 md:block md:w-[38%] md:max-w-106",
    },
    desktopBottomImage: {
      src: "/aboutus/history-1890-portrait.svg",
      alt: "Beheyt family workshop archive",
      width: 205,
      height: 263,
      wrapperClassName: "mt-12 hidden justify-start pl-30 md:flex lg:mt-15 lg:pl-82.5",
      className: "h-51.25 w-40 rounded-[12px] object-cover lg:h-65.75 lg:w-51.25",
    },
    mobileCollage: [
      {
        src: "/moblie-img/about-history-1890.svg",
        alt: "Les Frères Beheyt workshop desk 1890 - 1920",
        width: 309,
        height: 219,
        className: "ml-auto h-auto w-[92%] rounded-[12px] object-cover",
      },
      {
        src: "/moblie-img/about-history-1890-portrait.svg",
        alt: "Beheyt family workshop archive",
        width: 145,
        height: 186,
        className: "relative z-10 -mt-10 ml-[4%] h-auto w-[48%] rounded-[12px] object-cover",
      },
      {
        src: "/moblie-img/about-history-craft.svg",
        alt: "Goldsmith crafting ring by hand",
        width: 103,
        height: 121,
        className: "relative z-20 -mt-15 ml-[56%] h-auto w-[36%] rounded-[12px] object-cover",
      },
    ],
  },
  {
    id: "history-1955",
    year: "1968 - 1955",
    isLast: true,
    heading:
      "A new chapter began with the creation of SPRL Beheyt, strengthening the company’s position in the growing jewellery industry.",
    paragraphs: [
      "The Beheyt brothers partnered with Gilbert Sabbe, who took charge of the commercial development of the company. Following the passing of André Beheyt shortly after, Gilbert Sabbe became the head of the business and continued to expand its influence.",
      "As jewellery became one of the most important industries in the Kortrijk region, Beheyt established itself as a market leader in Belgium and Luxembourg. The company focused on sales and distribution while production was carried out both at the headquarters and through independent workshops.",
      "Over time, Beheyt jewellery reached international markets, with exports extending to the Netherlands, Germany, France, England, Switzerland, the United States, and Africa.",
    ],
    desktopAlign: "start",
    desktopRightImage: {
      src: "/aboutus/history-1955-ring.svg",
      alt: "SPRL Beheyt jewellery workshop 1955 - 1968",
      width: 330,
      height: 316,
      wrapperClassName: "hidden w-full shrink-0 md:block md:w-[34%] md:max-w-82.5",
    },
    desktopBottomImage: {
      src: "/aboutus/history-1955.svg",
      alt: "Handcrafted gold diamond wedding ring",
      width: 424,
      height: 300,
      wrapperClassName: "mt-12 hidden justify-start pl-10 md:flex lg:mt-15 lg:pl-22.5",
      className: "h-auto w-full max-w-75 rounded-[12px] object-cover lg:max-w-106",
    },
    mobileCollage: [
      {
        src: "/moblie-img/about-history-1955.svg",
        alt: "Handcrafted gold diamond wedding ring",
        width: 309,
        height: 219,
        className: "h-auto w-[84%] rounded-[12px] object-cover",
      },
      {
        src: "/moblie-img/about-history-1955-workshop.svg",
        alt: "SPRL Beheyt jewellery workshop 1955 - 1968",
        width: 210,
        height: 201,
        className: "relative z-10 -mt-11.25 ml-auto h-auto w-[58%] rounded-[12px] object-cover",
      },
    ],
  },
];

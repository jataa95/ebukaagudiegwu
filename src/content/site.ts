import type { StaticImageData } from "next/image";

import pink from "@/assets/works/flowered-pink.jpg";
import pinkGallery from "@/assets/works/flowered-pink-gallery.jpg";
import pinkVisitor from "@/assets/works/flowered-pink-visitor.jpg";
import pinkGuest from "@/assets/works/flowered-pink-guest.jpg";
import pinkViewer from "@/assets/works/flowered-pink-viewer.jpg";
import pinkTalk from "@/assets/works/flowered-pink-talk.jpg";
import pinkPostcard from "@/assets/works/flowered-pink-postcard.jpg";
import pinkFace from "@/assets/works/detail-flowered-pink-face.jpg";

import rush from "@/assets/works/rush-hour.jpg";
import rushSketch from "@/assets/works/rush-hour-sketch.jpg";
import rushBonnet from "@/assets/works/detail-rush-hour-bonnet.jpg";

import dntt from "@/assets/works/do-not-try-this-at-home.jpg";
import dnttFace from "@/assets/works/detail-dntt-face.jpg";
import dnttDoor from "@/assets/works/detail-dntt-doorway.jpg";

import chore from "@/assets/works/chore-of-choice.jpg";
import choreDetail from "@/assets/works/chore-of-choice-detail.jpg";

import mint from "@/assets/works/lady-in-mint.jpg";
import mintDetail from "@/assets/works/detail-mint.jpg";

import peace from "@/assets/works/peace-and-happiness.jpg";
import peaceFaces from "@/assets/works/detail-peace-faces.jpg";
import peaceWater from "@/assets/works/detail-peace-water.jpg";

import om2 from "@/assets/works/ordinary-moment-ii.jpg";
import om3 from "@/assets/works/ordinary-moment-iii.jpg";
import om4 from "@/assets/works/ordinary-moment-iv.jpg";

import progressFace from "@/assets/works/process-flowered-pink-face.jpg";

export type Shot = { src: StaticImageData; alt: string; label?: string; from?: string };

export const site = {
  name: "Ebuka P. Agudiegwu",
  short: "Agudiegwu",
  role: "Contemporary Painter",
  location: "Lagos, Nigeria",
  url: "https://ebukaagudiegwu.vercel.app",
  // TODO: replace with the studio's real enquiry address before launch.
  email: "hello@ebukaagudiegwu.com",
  instagram: "https://www.instagram.com/agu_diegwu/",
  handle: "@agu_diegwu",
};

export type Work = {
  slug: string;
  title: string;
  year: string;
  medium: string;
  size: string;
  status: string;
  blurb: string;
  cover: Shot;
  detail: Shot;
  shots: Shot[];
};

export const works: Work[] = [
  {
    slug: "yes-the-flowered-pink",
    title: "Yes! The Flowered Pink",
    year: "2025",
    medium: "Acrylic on canvas",
    size: "Details on request",
    status: "Exhibited",
    blurb:
      "A woman on a couch holds up a pink flowered dress, phone pressed to her shoulder, asking someone close which one to wear. In the mirror a man listens in. A painting about second opinions and the people we trust with small decisions.",
    cover: { src: pink, alt: "Yes! The Flowered Pink: a woman with a phone at her ear holds up a pink floral dress in front of an open wardrobe" },
    detail: { src: pinkFace, alt: "Detail of the woman on the phone" },
    shots: [
      { src: pink, alt: "Yes! The Flowered Pink, full painting", label: "Painting" },
      { src: pinkGallery, alt: "Yes! The Flowered Pink hanging on a gallery wall", label: "On the wall" },
      { src: pinkVisitor, alt: "A visitor studying Yes! The Flowered Pink", label: "In the gallery" },
      { src: pinkGuest, alt: "A guest smiling beside Yes! The Flowered Pink", label: "Opening night" },
      { src: pinkViewer, alt: "A viewer in a cap looking up at the painting", label: "Viewer" },
      { src: pinkTalk, alt: "Two visitors in conversation in front of the painting", label: "Conversation" },
      { src: pinkPostcard, alt: "A printed postcard of Yes! The Flowered Pink, 2025, held in hand", label: "Postcard" },
    ],
  },
  {
    slug: "rush-hour",
    title: "Rush Hour",
    year: "2026",
    medium: "Painting on canvas",
    size: "Details on request",
    status: "New",
    blurb:
      "Laundry room and bathroom as liminal spaces: not quite private, not yet public. Here the self is cleaned, mended and covered before stepping out the door. Fabric becomes identity, and garments are chosen the way we choose how to be seen.",
    cover: { src: rush, alt: "Rush Hour: a woman in a bonnet pulls on a sock beside a purple washing machine while two others get ready at the sink" },
    detail: { src: rushBonnet, alt: "Detail of the woman in the bonnet" },
    shots: [
      { src: rush, alt: "Rush Hour, full painting", label: "Painting" },
      { src: rushBonnet, alt: "Rush Hour, detail of the central figure", label: "Detail" },
      { src: rushSketch, alt: "Rush Hour, the pencil study for the painting, signed 2026", label: "Pencil study" },
    ],
  },
  {
    slug: "do-not-try-this-at-home",
    title: "Do Not Try This at Home",
    year: "2026",
    medium: "Painting on canvas",
    size: "Details on request",
    status: "2026",
    blurb:
      "Rooted in memory: a young girl who lost her arm in a childhood accident, painted whole, centred and at rest. The open doorway recalls the artist's mother's salon. A threshold to the past, and the quiet act of imagining an unbroken future.",
    cover: { src: dntt, alt: "Do Not Try This at Home: a young woman in a floral dress leans on a railing, children play through an open doorway behind her" },
    detail: { src: dnttDoor, alt: "Detail of children playing beyond the doorway" },
    shots: [
      { src: dntt, alt: "Do Not Try This at Home, full painting", label: "Painting" },
      { src: dnttFace, alt: "Do Not Try This at Home, detail of the face", label: "Portrait" },
      { src: dnttDoor, alt: "Do Not Try This at Home, detail of the doorway", label: "Doorway" },
    ],
  },
  {
    slug: "chore-of-choice",
    title: "Chore of Choice",
    year: "—",
    medium: "Acrylic on canvas",
    size: "Details on request",
    status: "Surreal",
    blurb:
      "Iron in hand, a woman in a lime slip looks straight out from a mountain of laundry. A domestic task turned into a stand-off, and a question about which labours we choose and which ones choose us.",
    cover: { src: chore, alt: "Chore of Choice: a woman in a lime green slip irons beside a pile of clothes in a tiled laundry room" },
    detail: { src: choreDetail, alt: "Detail of the woman ironing" },
    shots: [
      { src: chore, alt: "Chore of Choice, full painting", label: "Painting" },
      { src: choreDetail, alt: "Chore of Choice, detail", label: "Detail" },
    ],
  },
  {
    slug: "lady-in-mint",
    title: "Lady in Mint Two Piece",
    year: "—",
    medium: "Painting on canvas",
    size: "Details on request",
    status: "Threshold",
    blurb:
      "Seen through an iron gate, a woman in mint steps toward a courtyard dressed for celebration. We are coming from a past and heading into a future, but the present isn't our destination. The present is a threshold.",
    cover: { src: mint, alt: "Lady in Mint Two Piece: a woman in a mint dress seen through an arched iron gate, walking toward a yellow courtyard with bunting" },
    detail: { src: mintDetail, alt: "Detail of the woman in mint" },
    shots: [
      { src: mint, alt: "Lady in Mint Two Piece, full painting", label: "Painting" },
      { src: mintDetail, alt: "Lady in Mint Two Piece, detail", label: "Detail" },
    ],
  },
  {
    slug: "some-peace-and-happiness",
    title: "Some Peace and Happiness",
    year: "—",
    medium: "Acrylic on canvas",
    size: "Details on request",
    status: "Leisure",
    blurb:
      "Two friends in swim caps hold on to each other at the edge of a pool, one laughing, one pouting for the camera. Light breaks across the water. A painting of joy without an agenda.",
    cover: { src: peace, alt: "Some Peace and Happiness: two women in swim caps embrace in a turquoise pool" },
    detail: { src: peaceFaces, alt: "Detail of the two friends" },
    shots: [
      { src: peace, alt: "Some Peace and Happiness, full painting", label: "Painting" },
      { src: peaceFaces, alt: "Some Peace and Happiness, detail of the faces", label: "Detail" },
      { src: peaceWater, alt: "Some Peace and Happiness, detail of the water", label: "Water" },
    ],
  },
];

/** The "Ordinary Moment" series: small doorway paintings. */
export const ordinary: Shot[] = [
  { src: om2, alt: "Ordinary Moment II: a figure in a violet-blue hallway beside an open door", label: "Ordinary Moment II" },
  { src: om3, alt: "Ordinary Moment III: through a red room, a man pulls on his trousers in the next room", label: "Ordinary Moment III" },
  { src: om4, alt: "Ordinary Moment IV: in a dark room, a figure sweeps beneath a painting framed by a doorway", label: "Ordinary Moment IV" },
];

/** Hero stack. `tone` is the colour of the glow behind each canvas. */
export const heroShots: (Shot & { meta: string; tone: string })[] = [
  { src: pink, alt: "Yes! The Flowered Pink", meta: "Acrylic on canvas · 2025", tone: "#f0788c" },
  { src: rush, alt: "Rush Hour", meta: "Painting on canvas · 2026", tone: "#2f9d96" },
  { src: om2, alt: "Ordinary Moment II", meta: "Acrylic on canvas · 28 × 35 cm", tone: "#5b52f0" },
  { src: mint, alt: "Lady in Mint Two Piece", meta: "Painting on canvas", tone: "#f2a535" },
  { src: dntt, alt: "Do Not Try This at Home", meta: "Painting on canvas · 2026", tone: "#e8875a" },
  { src: peace, alt: "Some Peace and Happiness", meta: "Acrylic on canvas", tone: "#27b3d6" },
  { src: chore, alt: "Chore of Choice", meta: "Acrylic on canvas", tone: "#c9e53a" },
  { src: om3, alt: "Ordinary Moment III", meta: "Acrylic on canvas · 28 × 35 cm", tone: "#c5304f" },
];

/** Small set of canvases flicked through by the preloader. */
export const preloadShots: Shot[] = [
  { src: pink, alt: "Yes! The Flowered Pink" },
  { src: om2, alt: "Ordinary Moment II" },
  { src: rush, alt: "Rush Hour" },
  { src: peace, alt: "Some Peace and Happiness" },
  { src: mint, alt: "Lady in Mint Two Piece" },
  { src: chore, alt: "Chore of Choice" },
  { src: dntt, alt: "Do Not Try This at Home" },
  { src: om3, alt: "Ordinary Moment III" },
];

export const details: Shot[] = [
  { src: peaceFaces, alt: "Close-up of the two friends laughing in the pool", label: "Joy, Unposed", from: "Some Peace and Happiness" },
  { src: dnttFace, alt: "Close-up of a young woman's face and gold earrings", label: "Painted Whole", from: "Do Not Try This at Home" },
  { src: peaceWater, alt: "Close-up of light breaking on pool water", label: "Light on Water", from: "Some Peace and Happiness" },
  { src: rushBonnet, alt: "Close-up of a woman in a pink bonnet", label: "Before the Door", from: "Rush Hour" },
  { src: mintDetail, alt: "Close-up of the woman in mint behind the gate", label: "Through the Gate", from: "Lady in Mint Two Piece" },
];

export const studio = {
  artist: { src: pinkTalk, alt: "Visitors in conversation in front of Yes! The Flowered Pink at an exhibition" },
  stills: [
    { src: rushSketch, alt: "Pencil study for Rush Hour", label: "The pencil study" },
    { src: progressFace, alt: "A fine brush adding light to the face in Yes! The Flowered Pink", label: "Building the skin" },
    { src: rush, alt: "Rush Hour, finished", label: "The finished canvas" },
  ] as Shot[],
};

export const nav = [
  { label: "Works", href: "#works" },
  { label: "The Artist", href: "#artist" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const faqs = [
  {
    q: "Are the paintings available to buy?",
    a: "Some works are available and some are already in collections. Send an enquiry with the title you are interested in and the studio will tell you its status, size and price.",
  },
  {
    q: "Do you take commissions?",
    a: "Yes, a limited number each year. Share the moment, person or place you have in mind, the size you are imagining and where it will hang, and you will receive a proposal.",
  },
  {
    q: "What materials do you work with?",
    a: "Mostly acrylic on stretched canvas, built up in thin, careful layers from a detailed pencil study. Smaller works in the Ordinary Moment series are around 28 × 35 cm.",
  },
  {
    q: "Can you ship to my country?",
    a: "Yes. Works are packed in Lagos, Nigeria and shipped to collectors worldwide. Shipping is quoted separately based on the size of the piece and the destination.",
  },
  {
    q: "How long does a commission take?",
    a: "It depends on scale and detail. A timeline is agreed before work begins, and you receive progress images from the studio along the way.",
  },
  {
    q: "How should I care for my painting?",
    a: "Hang it indoors away from harsh direct sun and damp walls. Dust gently with a soft, dry brush, and never use water or cleaning products on the surface.",
  },
];

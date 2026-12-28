import { z } from "zod";
import {
  IMAGE_MEDIA_KEY,
  MAX_PROPERTY_IMAGES,
  MAX_PROPERTY_VIDEOS,
  MEDIA_PREFIX,
  VIDEO_MEDIA_KEY,
} from "@/lib/media";

const slug = z.string().trim().min(1).max(140).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, digits, and hyphens for the URL slug.");
const mediaUrl = z.string().refine((url) => url.startsWith(MEDIA_PREFIX) && IMAGE_MEDIA_KEY.test(url.slice(MEDIA_PREFIX.length)), "Use an uploaded image.");
const videoMediaUrl = z.string().refine((url) => url.startsWith(MEDIA_PREFIX) && VIDEO_MEDIA_KEY.test(url.slice(MEDIA_PREFIX.length)), "Use an uploaded video.");
const country = z.enum(["romania", "uae", "spain"]);
const shortText = z.string().trim().min(1).max(200);
const paragraph = z.string().trim().min(1).max(6000);
const positive = z.number().positive().max(1_000_000_000);
const roomCount = z.number().int().min(0).max(1000);
const publication = {
  id: z.uuid().optional(),
  slug,
  published: z.boolean().default(false),
};

export const propertyInput = z.object({
  ...publication,
  referenceCode: z.string().trim().max(70).optional(),
  title: shortText,
  titleRo: shortText.optional(),
  country,
  city: shortText,
  neighborhood: shortText,
  transactionType: z.enum(["sale", "rent"]),
  propertyType: z.enum(["apartment", "villa", "penthouse", "land", "commercial", "hotel"]),
  status: z.enum(["available", "exclusive", "reserved"]),
  priceEur: positive,
  priceBasis: z.enum(["total", "per_unit"]).optional(),
  usableArea: positive,
  variableSize: z.boolean().optional(),
  usableAreaOptions: z.array(positive).max(30).optional(),
  plotArea: positive.optional(),
  rooms: roomCount,
  bathrooms: roomCount,
  floor: shortText.optional(),
  yearBuilt: z.number().int().min(1).max(9999).optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  featured: z.boolean(),
  description: paragraph,
  descriptionRo: paragraph.optional(),
  fullDescription: z.array(paragraph).min(1).max(40),
  fullDescriptionRo: z.array(paragraph).max(40).optional(),
  features: z.array(shortText).max(100),
  featuresRo: z.array(shortText).max(100).optional(),
  images: z.array(mediaUrl).max(MAX_PROPERTY_IMAGES),
  videos: z.array(videoMediaUrl).max(MAX_PROPERTY_VIDEOS).optional(),
}).refine((record) => !record.published || record.images.length > 0, {
  path: ["images"], message: "Upload at least one photo before publishing.",
}).refine(
  (record) =>
    record.propertyType !== "commercial" ||
    !record.variableSize ||
    (record.usableAreaOptions?.length ?? 0) > 0,
  {
    path: ["usableAreaOptions"],
    message: "Add at least one usable area option when Variable size is enabled.",
  }
);

export const articleInput = z.object({
  ...publication,
  title: shortText,
  titleRo: shortText.optional(),
  excerpt: paragraph,
  excerptRo: paragraph.optional(),
  pullQuote: z.string().trim().max(2000),
  pullQuoteRo: z.string().trim().max(2000).optional(),
  content: z.array(paragraph).min(1).max(200),
  contentRo: z.array(paragraph).min(1).max(200).optional(),
  category: z.enum(["Romania", "Dubai & UAE", "Spain", "Investment Guides"]),
  relatedCountry: country.optional(),
  coverImage: z.union([mediaUrl, z.literal("")]),
  coverAlt: z.string().trim().max(240),
  readingTimeMinutes: z.number().int().min(1).max(240),
  author: shortText,
  publishedAt: z.iso.date(),
}).refine((record) => !record.published || (record.coverImage && record.coverAlt), {
  path: ["coverImage"], message: "Upload a cover image and add its description before publishing.",
});

const optionalSocialUrl = z.union([
  z.literal(""),
  z.string().trim().max(300).refine((value) => {
    try {
      const parsed = new URL(value);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }, "Enter a valid http(s) URL."),
]);

export const advisorInput = z.object({
  name: shortText,
  role: shortText,
  email: z.union([z.email().max(254), z.literal("")]),
  phone: z.string().trim().max(40).regex(/^[+0-9() .-]*$/),
  whatsapp: z.string().trim().regex(/^(\d{7,15})?$/),
  office: z.string().trim().max(240),
  photo: z.union([mediaUrl, z.literal("")]).default(""),
  bio: z.string().trim().max(600).default(""),
  linkedin: optionalSocialUrl.default(""),
  facebook: optionalSocialUrl.default(""),
});

const inquiryFields = {
  id: z.uuid(),
  name: shortText,
  email: z.email().max(254),
  message: z.string().trim().max(4000),
  format: z.enum(["virtual", "in-person"]).default("in-person"),
  website: z.string().max(300).optional(),
};

export const inquiryInput = z.discriminatedUnion("kind", [
  z.object({ ...inquiryFields, kind: z.literal("consultation"), country, mandate: z.enum(["investor", "individual", "corporate"]) }),
  z.object({ ...inquiryFields, kind: z.literal("viewing"), propertyId: z.uuid() }),
]);

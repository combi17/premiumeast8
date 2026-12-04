"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  COUNTRIES, PROPERTY_TYPE_LABELS, STATUS_LABELS,
  type BlogPost, type CountryCode, type Property,
} from "@/data/mock-data";

const photos = [
  ["/images/corridor-romania.jpg", "Romania architecture"],
  ["/images/corridor-uae.jpg", "Dubai skyline"],
  ["/images/corridor-spain.jpg", "Spain architecture"],
  ["/images/prop-ro-primaverii.jpg", "Primăverii residence"],
  ["/images/prop-ro-office.jpg", "Bucharest office"],
  ["/images/prop-ro-herastrau.jpg", "Herăstrău residence"],
  ["/images/prop-uae-downtown.jpg", "Downtown Dubai residence"],
  ["/images/prop-uae-hills.jpg", "Dubai Hills residence"],
  ["/images/prop-es-madrid.jpg", "Madrid residence"],
  ["/images/news-bucharest-prime.jpg", "Bucharest cityscape"],
  ["/images/news-spain-coast.jpg", "Spanish coast"],
] as const;
const categories: BlogPost["category"][] = ["Romania", "Dubai & UAE", "Spain", "Investment Guides"];
const control = "min-w-0 w-full rounded-[2px] border border-rule-strong bg-surface px-3 py-2.5 text-base font-normal text-ink focus:border-accent sm:text-sm";
const grid = "grid gap-4 sm:grid-cols-2";
const sectionClass = "space-y-4 border-t border-rule pt-5";
const labelClass = "font-serif text-xl text-ink";

function value(data: FormData, key: string) {
  return String(data.get(key) ?? "").trim();
}

function number(data: FormData, key: string) {
  const entry = value(data, key);
  return entry ? Number(entry) : undefined;
}

function lines(input: string) {
  return input.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
}

function slugFrom(title: string) {
  return title.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid min-w-0 gap-1.5 text-sm font-semibold text-ink">{label}{children}</label>;
}

function TextField({ name, label, initial, required, multiline }: {
  name: string;
  label: string;
  initial?: string;
  required?: boolean;
  multiline?: number;
}) {
  return (
    <Field label={label}>
      {multiline
        ? <textarea name={name} defaultValue={initial} required={required} rows={multiline} className={control} />
        : <input name={name} defaultValue={initial} required={required} className={control} />}
    </Field>
  );
}

function NumberField({ name, label, initial, required, whole, minimum = 0 }: {
  name: string;
  label: string;
  initial?: number;
  required?: boolean;
  whole?: boolean;
  minimum?: number;
}) {
  return <Field label={label}><input name={name} type="number" step={whole ? 1 : "any"} min={minimum} defaultValue={initial} required={required} className={control} /></Field>;
}

function PhotoField({ name, label, initial, optional }: {
  name: string;
  label: string;
  initial?: string;
  optional?: boolean;
}) {
  return (
    <Field label={label}>
      <select name={name} defaultValue={initial ?? (optional ? "" : photos[0][0])} className={control}>
        {optional && <option value="">None</option>}
        {initial && !photos.some(([path]) => path === initial) && <option value={initial}>{initial}</option>}
        {photos.map(([path, title]) => <option key={path} value={path}>{title}</option>)}
      </select>
    </Field>
  );
}

function CountryOptions() {
  return COUNTRIES.map(({ code, name }) => <option key={code} value={code}>{name}</option>);
}

function Actions({ label, onCancel }: { label: string; onCancel: () => void }) {
  return (
    <div className="flex flex-wrap justify-end gap-3 border-t border-rule pt-5">
      <button type="button" className="rounded-[2px] border border-rule-strong bg-surface px-4 py-2 text-sm font-semibold hover:border-ink" onClick={onCancel}>Cancel</button>
      <button type="submit" className="rounded-[2px] bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover">{label}</button>
    </div>
  );
}

export function PropertyForm({ property, onSave, onCancel }: {
  property?: Property;
  onSave: (item: Property) => void;
  onCancel: () => void;
}) {
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = value(data, "title");
    const city = value(data, "city");
    const neighborhood = value(data, "neighborhood");
    const description = value(data, "description");
    if (!title || !city || !neighborhood || !description) {
      setError("Enter a title, city, neighborhood, and summary.");
      return;
    }
    const country = value(data, "country") as CountryCode;
    const desk = COUNTRIES.find(({ code }) => code === country)!;
    const id = property?.id ?? crypto.randomUUID();
    const paragraphs = lines(value(data, "fullDescription"));
    const images = Array.from(
      new Set(["primary", "secondary", "tertiary"].map((key) => value(data, key)).filter(Boolean)),
    );
    onSave({
      id, title, country, city, neighborhood, description,
      slug: value(data, "slug") || slugFrom(title),
      referenceCode: value(data, "reference") || "PE-" + id.slice(0, 8).toUpperCase(),
      transactionType: value(data, "transaction") as Property["transactionType"],
      propertyType: value(data, "propertyType") as Property["propertyType"],
      status: value(data, "status") as Property["status"],
      priceEur: number(data, "priceEur") ?? 0,
      priceAed: number(data, "priceAed"),
      usableArea: number(data, "usableArea") ?? 0,
      plotArea: number(data, "plotArea"),
      rooms: number(data, "rooms") ?? 0,
      bathrooms: number(data, "bathrooms") ?? 0,
      floor: value(data, "floor") || undefined,
      yearBuilt: number(data, "yearBuilt"),
      featured: data.has("featured"),
      fullDescription: paragraphs.length ? paragraphs : [description],
      features: lines(value(data, "features")),
      images: images.length ? images : [photos[0][0]],
      agent: property?.country === country ? property.agent : { ...desk.leadAdvisor, office: desk.officeLocation },
      createdAt: property?.createdAt ?? new Date().toISOString(),
    });
  }

  return (
    <form onSubmit={submit} onChange={() => setError("")} className="space-y-5">
      <TextField name="title" label="Property title" initial={property?.title} required />
      <div className={grid}>
        <TextField name="slug" label="URL slug (optional)" initial={property?.slug} />
        <TextField name="reference" label="Reference code (optional)" initial={property?.referenceCode} />
        <Field label="Country"><select name="country" defaultValue={property?.country ?? "romania"} className={control}><CountryOptions /></select></Field>
        <TextField name="city" label="City" initial={property?.city} required />
        <TextField name="neighborhood" label="Neighborhood" initial={property?.neighborhood} required />
        <Field label="Transaction"><select name="transaction" defaultValue={property?.transactionType ?? "sale"} className={control}><option value="sale">Sale</option><option value="rent">Rent</option></select></Field>
        <Field label="Property type"><select name="propertyType" defaultValue={property?.propertyType ?? "apartment"} className={control}>{Object.entries(PROPERTY_TYPE_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></Field>
        <Field label="Status"><select name="status" defaultValue={property?.status ?? "available"} className={control}>{Object.entries(STATUS_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></Field>
      </div>
      <section className={sectionClass}>
        <h2 className={labelClass}>Price and specifications</h2>
        <div className={grid}>
          <NumberField name="priceEur" label="Price (EUR)" initial={property?.priceEur} required minimum={1} />
          <NumberField name="priceAed" label="Price (AED, optional)" initial={property?.priceAed} />
          <NumberField name="usableArea" label="Usable area (m²)" initial={property?.usableArea} required minimum={1} />
          <NumberField name="plotArea" label="Plot area (m², optional)" initial={property?.plotArea} />
          <NumberField name="rooms" label="Rooms" initial={property?.rooms ?? 0} required whole />
          <NumberField name="bathrooms" label="Bathrooms" initial={property?.bathrooms ?? 0} required whole />
          <TextField name="floor" label="Floor (optional)" initial={property?.floor} />
          <NumberField name="yearBuilt" label="Year built (optional)" initial={property?.yearBuilt} whole minimum={1} />
        </div>
        <label className="flex items-center gap-2 text-sm text-ink"><input type="checkbox" name="featured" defaultChecked={property?.featured} className="accent-accent" /> Feature on the country page</label>
      </section>
      <section className={sectionClass}>
        <h2 className={labelClass}>Description and photos</h2>
        <TextField name="description" label="Summary" initial={property?.description} required multiline={2} />
        <TextField name="fullDescription" label="Full description (one paragraph per line)" initial={property?.fullDescription.join("\n\n")} multiline={4} />
        <TextField name="features" label="Amenities (one per line)" initial={property?.features.join("\n")} multiline={3} />
        <div className={grid}>
          <PhotoField name="primary" label="Primary photo" initial={property?.images[0]} />
          <PhotoField name="secondary" label="Second photo (optional)" initial={property?.images[1]} optional />
          <PhotoField name="tertiary" label="Third photo (optional)" initial={property?.images[2]} optional />
        </div>
      </section>
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      <Actions label="Save property" onCancel={onCancel} />
    </form>
  );
}

export function ArticleForm({ article, onSave, onCancel }: {
  article?: BlogPost;
  onSave: (item: BlogPost) => void;
  onCancel: () => void;
}) {
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = value(data, "title");
    const excerpt = value(data, "excerpt");
    const author = value(data, "author");
    const coverAlt = value(data, "coverAlt");
    const content = lines(value(data, "content"));
    if (!title || !excerpt || !author || !coverAlt || !content.length) {
      setError("Enter a title, summary, author, cover image description, and article body.");
      return;
    }
    onSave({
      id: article?.id ?? crypto.randomUUID(),
      title, excerpt, author, coverAlt, content,
      slug: value(data, "slug") || slugFrom(title),
      category: value(data, "category") as BlogPost["category"],
      relatedCountry: (value(data, "relatedCountry") || undefined) as CountryCode | undefined,
      pullQuote: value(data, "pullQuote"),
      coverImage: value(data, "coverImage"),
      readingTimeMinutes: number(data, "readingTime") ?? Math.max(1, Math.ceil(content.join(" ").split(/\s+/).length / 220)),
      publishedAt: value(data, "publishedAt") || new Date().toISOString().slice(0, 10),
    });
  }

  return (
    <form onSubmit={submit} onChange={() => setError("")} className="space-y-5">
      <TextField name="title" label="Article title" initial={article?.title} required />
      <div className={grid}>
        <TextField name="slug" label="URL slug (optional)" initial={article?.slug} />
        <TextField name="author" label="Author" initial={article?.author ?? "Premium East8 Insights"} required />
        <Field label="Category"><select name="category" defaultValue={article?.category ?? "Investment Guides"} className={control}>{categories.map((category) => <option key={category}>{category}</option>)}</select></Field>
        <Field label="Related country (optional)"><select name="relatedCountry" defaultValue={article?.relatedCountry ?? ""} className={control}><option value="">None</option><CountryOptions /></select></Field>
        <Field label="Publication date"><input name="publishedAt" type="date" defaultValue={article?.publishedAt.slice(0, 10) ?? new Date().toISOString().slice(0, 10)} required className={control} /></Field>
        <NumberField name="readingTime" label="Reading time (minutes, optional)" initial={article?.readingTimeMinutes} minimum={1} whole />
      </div>
      <section className={sectionClass}>
        <h2 className={labelClass}>Article content</h2>
        <TextField name="excerpt" label="Summary" initial={article?.excerpt} required multiline={2} />
        <TextField name="content" label="Article body (one paragraph per line)" initial={article?.content.join("\n\n")} required multiline={5} />
        <TextField name="pullQuote" label="Pull quote (optional)" initial={article?.pullQuote} multiline={2} />
        <div className={grid}>
          <PhotoField name="coverImage" label="Cover image" initial={article?.coverImage} />
          <TextField name="coverAlt" label="Cover image description" initial={article?.coverAlt} required />
        </div>
      </section>
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      <Actions label="Save article" onCancel={onCancel} />
    </form>
  );
}

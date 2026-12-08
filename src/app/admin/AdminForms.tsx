"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  COUNTRIES, PROPERTY_TYPE_LABELS, STATUS_LABELS,
  type AdminArticle, type AdminProperty, type AdvisorProfile, type BlogPost,
} from "@/data/content";

import { ContentImage } from "@/components/ContentImage";
import { MAX_IMAGE_BYTES, MAX_PROPERTY_IMAGES } from "@/lib/media";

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

function PhotoField({ images, label, limit, onChange, onBusy }: {
  images: string[];
  label: string;
  limit: number;
  onChange: (images: string[]) => void;
  onBusy: (busy: boolean) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function upload(files: File[]) {
    if (!files.length) return;
    if (files.length > limit - images.length) {
      setError(limit === 1 ? "Remove the existing image before replacing it." : `You can add up to ${limit} photos.`);
      return;
    }
    if (files.some((file) => file.size > MAX_IMAGE_BYTES)) {
      setError("Each photo must be under 12 MB.");
      return;
    }
    setError("");
    setUploading(true);
    onBusy(true);
    const next = [...images];
    try {
      for (const file of files) {
        const response = await fetch("/api/admin/upload", { method: "POST", body: file });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        next.push(result.url);
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Upload failed. Try again.");
    } finally {
      onChange(next);
      setUploading(false);
      onBusy(false);
    }
  }

  return (
    <fieldset className="space-y-3" disabled={uploading}>
      <legend className="text-sm font-semibold text-ink">{label}</legend>
      {images.length > 0 && (
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((url, index) => (
            <li key={url} className="min-w-0 overflow-hidden rounded-[2px] border border-rule bg-surface">
              <ContentImage src={url} alt="" width={220} height={140} className="aspect-[11/7] w-full object-cover" />
              <div className="flex flex-wrap gap-2 p-2 text-xs">
                {limit > 1 && (index === 0 ? <span>Primary</span> : (
                  <button type="button" className="underline" onClick={() => onChange([url, ...images.filter((image) => image !== url)])}>Make primary</button>
                ))}
                <button type="button" className="text-red-800 underline" aria-label={`Remove photo ${index + 1}`}
                  onClick={() => onChange(images.filter((image) => image !== url))}>Remove</button>
              </div>
            </li>
          ))}
        </ol>
      )}
      {images.length < limit && (
        <label className="grid gap-1 text-xs text-ink-muted">
          JPEG, PNG, WebP or AVIF, up to 12 MB each
          <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple={limit > 1}
            aria-label={label} className={control} onChange={(event) => {
              const files = Array.from(event.currentTarget.files ?? []);
              event.currentTarget.value = "";
              void upload(files);
            }} />
        </label>
      )}
      {uploading && <p role="status" className="text-xs text-ink-muted">Uploading photos…</p>}
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
    </fieldset>
  );
}

function PublicationField({ published }: { published?: boolean }) {
  return (
    <Field label="Visibility">
      <select name="publication" defaultValue={published ? "published" : "draft"} className={control}>
        <option value="draft">Draft</option>
        <option value="published">Published</option>
      </select>
    </Field>
  );
}

function CountryOptions() {
  return COUNTRIES.map(({ code, name }) => <option key={code} value={code}>{name}</option>);
}

function Actions({ label, onCancel, disabled }: { label: string; onCancel: () => void; disabled?: boolean }) {
  return (
    <div className="flex flex-wrap justify-end gap-3 border-t border-rule pt-5">
      <button type="button" className="rounded-[2px] border border-rule-strong bg-surface px-4 py-2 text-sm font-semibold hover:border-ink" onClick={onCancel}>Cancel</button>
      <button type="submit" disabled={disabled} className="rounded-[2px] bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50">{label}</button>
    </div>
  );
}

export function PropertyForm({ property, onSave, onCancel, pending }: {
  property?: AdminProperty;
  onSave: (item: unknown) => void;
  onCancel: () => void;
  pending: boolean;
}) {
  const [images, setImages] = useState(property?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || uploading) return;
    const data = new FormData(event.currentTarget);
    const title = value(data, "title");
    const city = value(data, "city");
    const neighborhood = value(data, "neighborhood");
    const description = value(data, "description");
    if (!title || !city || !neighborhood || !description) {
      setError("Enter a title, city, neighborhood, and summary.");
      return;
    }
    const country = value(data, "country");
    const paragraphs = lines(value(data, "fullDescription"));
    onSave({
      id: property?.id, title, country, city, neighborhood, description,
      published: value(data, "publication") === "published",
      slug: value(data, "slug") || slugFrom(title),
      referenceCode: value(data, "reference"),
      transactionType: value(data, "transaction"),
      propertyType: value(data, "propertyType"),
      status: value(data, "status"),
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
      images,
    });
  }

  return (
    <form onSubmit={submit} onChange={() => setError("")} className="space-y-5">
      <TextField name="title" label="Property title" initial={property?.title} required />
      <div className={grid}>
        <PublicationField published={property?.published} />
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
        <PhotoField label="Property photos" images={images} limit={MAX_PROPERTY_IMAGES} onChange={setImages} onBusy={setUploading} />
      </section>
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      <Actions label={pending ? "Saving…" : "Save property"} onCancel={onCancel} disabled={pending || uploading} />
    </form>
  );
}

export function ArticleForm({ article, onSave, onCancel, pending }: {
  article?: AdminArticle;
  onSave: (item: unknown) => void;
  onCancel: () => void;
  pending: boolean;
}) {
  const [images, setImages] = useState(article?.coverImage ? [article.coverImage] : []);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || uploading) return;
    const data = new FormData(event.currentTarget);
    const title = value(data, "title");
    const excerpt = value(data, "excerpt");
    const author = value(data, "author");
    const coverAlt = value(data, "coverAlt");
    const content = lines(value(data, "content"));
    if (!title || !excerpt || !author || !content.length) {
      setError("Enter a title, summary, author, and article body.");
      return;
    }
    onSave({
      id: article?.id,
      published: value(data, "publication") === "published",
      title, excerpt, author, coverAlt, content,
      slug: value(data, "slug") || slugFrom(title),
      category: value(data, "category"),
      relatedCountry: value(data, "relatedCountry") || undefined,
      pullQuote: value(data, "pullQuote"),
      coverImage: images[0] ?? "",
      readingTimeMinutes: number(data, "readingTime") ?? Math.max(1, Math.ceil(content.join(" ").split(/\s+/).length / 220)),
      publishedAt: value(data, "publishedAt") || new Date().toISOString().slice(0, 10),
    });
  }

  return (
    <form onSubmit={submit} onChange={() => setError("")} className="space-y-5">
      <TextField name="title" label="Article title" initial={article?.title} required />
      <div className={grid}>
        <PublicationField published={article?.published} />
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
        <PhotoField label="Cover image" images={images} limit={1} onChange={setImages} onBusy={setUploading} />
        <TextField name="coverAlt" label="Cover image description" initial={article?.coverAlt} />
      </section>
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      <Actions label={pending ? "Saving…" : "Save article"} onCancel={onCancel} disabled={pending || uploading} />
    </form>
  );
}

export function AdvisorForm({ advisor, onSave, onCancel, pending }: {
  advisor: AdvisorProfile;
  onSave: (item: unknown) => void;
  onCancel: () => void;
  pending: boolean;
}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    onSave(Object.fromEntries(["name", "role", "office", "email", "phone", "whatsapp"].map((key) => [key, value(data, key)])));
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <TextField name="name" label="Name" initial={advisor.name} required />
      <TextField name="role" label="Role" initial={advisor.role} required />
      <TextField name="office" label="Office (optional)" initial={advisor.office} />
      <TextField name="email" label="Public email (optional)" initial={advisor.email} />
      <TextField name="phone" label="Phone (optional)" initial={advisor.phone} />
      <TextField name="whatsapp" label="WhatsApp with country code, digits only (optional)" initial={advisor.whatsapp} />
      <Actions label={pending ? "Saving…" : "Save profile"} onCancel={onCancel} disabled={pending} />
    </form>
  );
}

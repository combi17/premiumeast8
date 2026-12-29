"use client";

import { useMemo, useRef, useState, type ClipboardEvent, type DragEvent, type FormEvent, type ReactNode } from "react";
import { FileText, Film, Plus, Trash2, Upload } from "lucide-react";
import {
  COUNTRIES, PROPERTY_TYPE_LABELS, STATUS_LABELS, getAreaUnit, isPerAreaUnitPrice,
  type AdminArticle, type AdminProperty, type AdvisorProfile, type BlogPost, type PriceBasis,
} from "@/data/content";

import { ArticleBody } from "@/components/ArticleBody";
import { ContentImage } from "@/components/ContentImage";
import { AdminMapPicker } from "@/components/AdminMapPicker";
import { SelectMenu, type SelectOption } from "@/components/SelectMenu";
import { articleImageLine, parseArticleBody, plainText } from "@/lib/article-blocks";
import { htmlToArticle, imageIndex, importArticle } from "@/lib/article-import";
import {
  MAX_IMAGE_BYTES,
  MAX_PROPERTY_IMAGES,
  MAX_PROPERTY_VIDEOS,
  MAX_VIDEO_BYTES,
} from "@/lib/media";

const categories: BlogPost["category"][] = ["Romania", "Dubai & UAE", "Spain", "Investment Guides"];
const control = "min-w-0 w-full rounded-[2px] border border-rule-strong bg-control px-3 py-2.5 text-base font-normal text-ink focus:border-accent sm:text-sm";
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

function NumberField({ name, label, initial, required, whole, step, placeholder, minimum = 0 }: {
  name: string;
  label: string;
  initial?: number;
  required?: boolean;
  whole?: boolean;
  step?: number | "any";
  placeholder?: string;
  minimum?: number;
}) {
  return <Field label={label}><input name={name} type="number" step={step ?? (whole ? 1 : "any")} min={minimum} placeholder={placeholder} defaultValue={initial} required={required} className={control} /></Field>;
}

function PhotoField({ images, label, limit, uploadKind, aspect = "landscape", hint, onChange, onBusy }: {
  images: string[];
  label: string;
  limit: number;
  uploadKind: "property" | "article" | "advisor";
  aspect?: "landscape" | "portrait";
  hint?: string;
  onChange: (images: string[]) => void;
  onBusy: (busy: boolean) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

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
        const response = await fetch(`/api/admin/upload?kind=${uploadKind}`, { method: "POST", body: file });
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

  function handleDrag(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (uploading) return;
    if (event.type === "dragenter" || event.type === "dragover") {
      setDragActive(true);
    } else if (event.type === "dragleave") {
      const nextTarget = event.relatedTarget as Node | null;
      if (!event.currentTarget.contains(nextTarget)) {
        setDragActive(false);
      }
    }
  }

  function handleDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
    if (uploading) return;
    const dropped = Array.from(event.dataTransfer.files ?? []).filter((file) =>
      file.type.startsWith("image/") || /\.(jpe?g|png|webp|avif)$/i.test(file.name)
    );
    if (!dropped.length) {
      setError("Drop a JPEG, PNG, WebP, or AVIF image.");
      return;
    }
    void upload(limit === 1 ? [dropped[0]] : dropped);
  }

  return (
    <fieldset className="space-y-3" disabled={uploading}>
      <legend className="text-sm font-semibold text-ink">{label}</legend>
      {images.length > 0 && (
        aspect === "portrait" ? (
          <div className="flex flex-wrap items-end gap-4">
            <div className="w-40 overflow-hidden rounded-[2px] border border-rule bg-surface-subtle">
              <ContentImage
                src={images[0]}
                alt="Advisor portrait preview"
                width={320}
                height={426}
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>
            <div className="space-y-2 pb-1 text-xs">
              <p className="text-ink-muted">Vertical rectangle portrait (3:4)</p>
              <button
                type="button"
                className="text-red-800 underline"
                aria-label="Remove advisor photo"
                onClick={() => onChange([])}
              >
                Remove photo
              </button>
            </div>
          </div>
        ) : (
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((url, index) => (
              <li key={url} className="min-w-0 overflow-hidden rounded-[2px] border border-rule bg-card">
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
        )
      )}
      {images.length < limit && (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          onKeyDown={(event) => {
            if ((event.key === "Enter" || event.key === " ") && !uploading) {
              event.preventDefault();
              inputRef.current?.click();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={label}
          className={`group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[2px] border border-dashed px-5 py-7 text-center transition-colors duration-200 ${
            dragActive
              ? "border-accent bg-accent-soft"
              : "border-rule-strong bg-canvas hover:border-ink"
          }`}
        >
          <span className={`inline-flex h-10 w-10 items-center justify-center rounded-[2px] border transition-colors ${
            dragActive
              ? "border-accent bg-control text-accent"
              : "border-rule bg-control text-ink-secondary group-hover:border-rule-strong group-hover:text-ink"
          }`}>
            <Upload className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <p className="text-sm font-medium text-ink">
            {dragActive
              ? (limit === 1 ? "Drop photo to upload" : "Drop photos to upload")
              : (limit === 1 ? "Drag & drop a photo here, or click to browse" : "Drag & drop photos here, or click to browse")}
          </p>
          <p className="text-xs text-ink-muted">
            {hint ?? "JPEG, PNG, WebP or AVIF, up to 12 MB each"}
          </p>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            multiple={limit > 1}
            tabIndex={-1}
            className="sr-only"
            onChange={(event) => {
              const files = Array.from(event.currentTarget.files ?? []);
              event.currentTarget.value = "";
              void upload(files);
            }}
          />
        </div>
      )}
      {uploading && (
        <p role="status" className="text-xs text-ink-muted">
          {uploadKind === "property" ? "Uploading and watermarking photos…" : "Uploading photo…"}
        </p>
      )}
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
    </fieldset>
  );
}

function VideoField({ videos, limit, onChange, onBusy }: {
  videos: string[];
  limit: number;
  onChange: (videos: string[]) => void;
  onBusy: (busy: boolean) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function upload(files: File[]) {
    if (!files.length) return;
    if (files.length > limit - videos.length) {
      setError(`You can add up to ${limit} videos.`);
      return;
    }
    if (files.some((file) => file.size > MAX_VIDEO_BYTES)) {
      setError("Each video must be under 80 MB.");
      return;
    }
    setError("");
    setUploading(true);
    onBusy(true);
    const next = [...videos];
    try {
      for (const file of files) {
        const response = await fetch("/api/admin/upload?kind=property-video", { method: "POST", body: file });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        next.push(result.url);
      }
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Video upload failed. Try again.");
    } finally {
      onChange(next);
      setUploading(false);
      onBusy(false);
    }
  }

  function handleDrag(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (uploading) return;
    if (event.type === "dragenter" || event.type === "dragover") {
      setDragActive(true);
    } else if (event.type === "dragleave") {
      const nextTarget = event.relatedTarget as Node | null;
      if (!event.currentTarget.contains(nextTarget)) {
        setDragActive(false);
      }
    }
  }

  function handleDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
    if (uploading) return;
    const dropped = Array.from(event.dataTransfer.files ?? []).filter((file) =>
      file.type.startsWith("video/") || /\.(mp4|mov|webm|m4v)$/i.test(file.name)
    );
    if (!dropped.length) {
      setError("Drop an MP4, MOV, or WebM video.");
      return;
    }
    void upload(dropped);
  }

  return (
    <div role="group" aria-labelledby="property-videos-label" className="space-y-3 rounded-[2px] border border-rule bg-canvas p-4">
      <div className="flex items-center justify-between gap-2">
        <p id="property-videos-label" className="text-sm font-semibold text-ink">
          Property videos
        </p>
        <span className="text-xs text-ink-muted">Shown last in gallery</span>
      </div>
      {videos.length > 0 && (
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {videos.map((url, index) => (
            <li key={url} className="min-w-0 overflow-hidden rounded-[2px] border border-rule bg-card">
              <video
                src={url}
                controls
                playsInline
                preload="metadata"
                className="aspect-[16/10] w-full bg-black object-contain"
              />
              <div className="flex items-center justify-between gap-2 p-2 text-xs">
                <span className="text-ink-muted">Video {index + 1}</span>
                <button
                  type="button"
                  disabled={uploading}
                  className="text-red-800 underline disabled:opacity-50"
                  aria-label={`Remove video ${index + 1}`}
                  onClick={() => onChange(videos.filter((video) => video !== url))}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}
      {videos.length < limit && (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          onKeyDown={(event) => {
            if ((event.key === "Enter" || event.key === " ") && !uploading) {
              event.preventDefault();
              inputRef.current?.click();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Upload property videos"
          className={`group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[2px] border border-dashed px-5 py-7 text-center transition-colors duration-200 ${
            uploading
              ? "cursor-wait border-rule bg-surface-subtle opacity-70"
              : dragActive
                ? "border-accent bg-accent-soft"
                : "border-rule-strong bg-control hover:border-ink"
          }`}
        >
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-[2px] border transition-colors ${
              dragActive
                ? "border-accent bg-control text-accent"
                : "border-rule bg-canvas text-ink-secondary group-hover:border-rule-strong group-hover:text-ink"
            }`}
          >
            <Film className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <p className="text-sm font-medium text-ink">
            {dragActive ? "Drop videos to upload" : "Drag & drop videos here, or click to browse"}
          </p>
          <p className="text-xs text-ink-muted">
            MP4, MOV or WebM · up to 80 MB each · automatically watermarked
          </p>
          <input
            ref={inputRef}
            type="file"
            accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm,.m4v"
            multiple
            disabled={uploading}
            tabIndex={-1}
            className="sr-only"
            onChange={(event) => {
              const files = Array.from(event.currentTarget.files ?? []);
              event.currentTarget.value = "";
              void upload(files);
            }}
          />
        </div>
      )}
      {uploading && (
        <p role="status" className="text-xs text-ink-muted">
          Uploading and watermarking video… (this may take a moment)
        </p>
      )}
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
    </div>
  );
}

function SelectField({
  label,
  name,
  value,
  defaultValue,
  onChange,
  options,
}: {
  label: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (next: string) => void;
  options: readonly SelectOption[];
}) {
  return (
    <div className="grid min-w-0 gap-1.5">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <SelectMenu
        name={name}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        ariaLabel={label}
        options={options}
        triggerClassName="h-11 sm:h-10"
      />
    </div>
  );
}

function PublicationField({ published }: { published?: boolean }) {
  return (
    <SelectField
      label="Visibility"
      name="publication"
      defaultValue={published ? "published" : "draft"}
      options={[
        { value: "draft", label: "Draft" },
        { value: "published", label: "Published" },
      ]}
    />
  );
}

const countrySelectOptions: SelectOption[] = COUNTRIES.map(({ code, name }) => ({
  value: code,
  label: name,
}));

const propertyTypeSelectOptions: SelectOption[] = Object.entries(
  PROPERTY_TYPE_LABELS
).map(([key, label]) => ({ value: key, label }));

const statusSelectOptions: SelectOption[] = Object.entries(STATUS_LABELS).map(
  ([key, label]) => ({ value: key, label })
);

const categorySelectOptions: SelectOption[] = categories.map((category) => ({
  value: category,
  label: category,
}));

function Actions({ label, onCancel, disabled }: { label: string; onCancel: () => void; disabled?: boolean }) {
  return (
    <div className="flex flex-wrap justify-end gap-3 border-t border-rule pt-5">
      <button type="button" className="rounded-[2px] border border-rule-strong bg-control px-4 py-2 text-sm font-semibold hover:border-ink" onClick={onCancel}>Cancel</button>
      <button type="submit" disabled={disabled} className="rounded-[2px] bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50">{label}</button>
    </div>
  );
}

type CopyLanguage = "en" | "ro";

/** English / Română switch shared by the property and article forms. */
function LanguageSwitch({ label, language, onChange, hasRomanian }: {
  label: string;
  language: CopyLanguage;
  onChange: (language: CopyLanguage) => void;
  hasRomanian: boolean;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="inline-flex rounded-[2px] border border-rule-strong bg-canvas p-0.5"
    >
      <button
        type="button"
        role="tab"
        aria-selected={language === "en"}
        onClick={() => onChange("en")}
        className={`rounded-[2px] px-3 py-1.5 text-xs font-semibold transition-colors ${
          language === "en"
            ? "bg-overlay text-ink shadow-[0_1px_2px_rgb(var(--shade)_/_calc(0.06*var(--shade-k)))]"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        English
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={language === "ro"}
        onClick={() => onChange("ro")}
        className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-xs font-semibold transition-colors ${
          language === "ro"
            ? "bg-overlay text-ink shadow-[0_1px_2px_rgb(var(--shade)_/_calc(0.06*var(--shade-k)))]"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        Română
        {hasRomanian && (
          <span
            aria-label="Romanian translation added"
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
        )}
      </button>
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
  const [hasVideos, setHasVideos] = useState(Boolean(property?.videos?.length));
  const [videos, setVideos] = useState(property?.videos ?? []);
  const [uploading, setUploading] = useState(false);
  const [countryValue, setCountryValue] = useState<AdminProperty["country"]>(property?.country ?? "romania");
  const [cityValue, setCityValue] = useState(property?.city ?? "");
  const [neighborhoodValue, setNeighborhoodValue] = useState(property?.neighborhood ?? "");
  const [transactionTypeValue, setTransactionTypeValue] = useState<AdminProperty["transactionType"]>(
    property?.transactionType ?? "sale"
  );
  const [propertyTypeValue, setPropertyTypeValue] = useState<AdminProperty["propertyType"]>(
    property?.propertyType ?? "apartment"
  );
  const [priceBasis, setPriceBasis] = useState<PriceBasis>(() =>
    property && isPerAreaUnitPrice(property) ? "per_unit" : "total"
  );
  const [variableSize, setVariableSize] = useState<boolean>(
    Boolean(property?.propertyType === "commercial" && property?.variableSize)
  );
  const [sizeOptions, setSizeOptions] = useState<string[]>(() => {
    if (
      property?.propertyType === "commercial" &&
      property.variableSize &&
      property.usableAreaOptions?.length
    ) {
      return property.usableAreaOptions.map((size) => String(size));
    }
    return [property?.usableArea ? String(property.usableArea) : ""];
  });
  const [titleEn, setTitleEn] = useState(property?.title ?? "");
  const [titleRo, setTitleRo] = useState(property?.titleRo ?? "");
  const [descriptionEn, setDescriptionEn] = useState(property?.description ?? "");
  const [descriptionRo, setDescriptionRo] = useState(property?.descriptionRo ?? "");
  const [fullDescriptionEn, setFullDescriptionEn] = useState(property?.fullDescription.join("\n\n") ?? "");
  const [fullDescriptionRo, setFullDescriptionRo] = useState(property?.fullDescriptionRo?.join("\n\n") ?? "");
  const [featuresEn, setFeaturesEn] = useState(property?.features.join("\n") ?? "");
  const [featuresRo, setFeaturesRo] = useState(property?.featuresRo?.join("\n") ?? "");
  const [copyLang, setCopyLang] = useState<CopyLanguage>("en");
  const [coords, setCoords] = useState<{ latitude?: number; longitude?: number }>({
    latitude: property?.latitude,
    longitude: property?.longitude,
  });
  const [error, setError] = useState("");
  const areaUnit = getAreaUnit(countryValue);
  const isOffice = propertyTypeValue === "commercial";
  const isSale = transactionTypeValue === "sale";
  const isPerUnitMonthly = isOffice && transactionTypeValue === "rent";
  const effectivePriceBasis: PriceBasis = isPerUnitMonthly
    ? "per_unit"
    : isSale
      ? priceBasis
      : "total";
  const isPerUnitSale = isSale && effectivePriceBasis === "per_unit";
  const hasRomanianCopy = Boolean(
    titleRo.trim() || descriptionRo.trim() || fullDescriptionRo.trim() || featuresRo.trim()
  );

  function handleTransactionTypeChange(next: AdminProperty["transactionType"]) {
    setTransactionTypeValue(next);
    if (next === "sale" && isOffice && variableSize) {
      setPriceBasis("per_unit");
    }
  }

  function handleVariableSizeToggle(checked: boolean) {
    setVariableSize(checked);
    if (checked && sizeOptions.length === 0) {
      setSizeOptions([""]);
    }
    if (checked && transactionTypeValue === "sale") {
      setPriceBasis("per_unit");
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || uploading) return;
    const data = new FormData(event.currentTarget);
    const title = titleEn.trim();
    const city = value(data, "city");
    const neighborhood = value(data, "neighborhood");
    const description = descriptionEn.trim();
    if (!title || !city || !neighborhood || !description) {
      if (!description) setCopyLang("en");
      setError("Enter a title, city, neighborhood, and English summary.");
      return;
    }

    let usableArea = number(data, "usableArea") ?? 0;
    let usableAreaOptions: number[] | undefined;

    if (isOffice && variableSize) {
      const parsedOptions: number[] = [];
      for (const rawOption of sizeOptions) {
        const trimmed = rawOption.trim();
        if (!trimmed) continue;
        const parsed = Number(trimmed);
        if (!Number.isFinite(parsed) || parsed <= 0) {
          setError("Enter valid positive numbers for all usable area options.");
          return;
        }
        parsedOptions.push(parsed);
      }
      if (!parsedOptions.length) {
        setError(`Add at least one usable area option (${areaUnit}).`);
        return;
      }
      usableAreaOptions = parsedOptions;
      usableArea = parsedOptions[0];
    }

    const country = value(data, "country");
    const paragraphs = lines(fullDescriptionEn);
    const roParagraphs = lines(fullDescriptionRo);
    const roFeatures = lines(featuresRo);
    onSave({
      id: property?.id,
      title,
      titleRo: titleRo.trim() || undefined,
      country,
      city,
      neighborhood,
      description,
      descriptionRo: descriptionRo.trim() || undefined,
      published: value(data, "publication") === "published",
      slug: value(data, "slug") || slugFrom(title),
      referenceCode: value(data, "reference"),
      transactionType: transactionTypeValue,
      propertyType: propertyTypeValue,
      status: value(data, "status"),
      priceEur: number(data, "priceEur") ?? 0,
      priceBasis: effectivePriceBasis,
      usableArea,
      variableSize: isOffice && variableSize ? true : undefined,
      usableAreaOptions,
      plotArea: number(data, "plotArea"),
      rooms: isOffice ? 0 : (number(data, "rooms") ?? 0),
      bathrooms: isOffice ? 0 : (number(data, "bathrooms") ?? 0),
      floor: value(data, "floor") || undefined,
      yearBuilt: number(data, "yearBuilt"),
      latitude: coords.latitude,
      longitude: coords.longitude,
      featured: data.has("featured"),
      fullDescription: paragraphs.length ? paragraphs : [description],
      fullDescriptionRo: roParagraphs.length ? roParagraphs : undefined,
      features: lines(featuresEn),
      featuresRo: roFeatures.length ? roFeatures : undefined,
      images,
      videos: hasVideos && videos.length ? videos : undefined,
    });
  }

  return (
    <form onSubmit={submit} onChange={() => setError("")} className="space-y-5">
      <Field label="Property title (English)">
        <input
          name="title"
          value={titleEn}
          onChange={(e) => setTitleEn(e.target.value)}
          required
          className={control}
        />
      </Field>
      <div className={grid}>
        <PublicationField published={property?.published} />
        <TextField name="slug" label="URL slug (optional)" initial={property?.slug} />
        <TextField name="reference" label="Reference code (optional)" initial={property?.referenceCode} />
        <SelectField
          label="Country"
          name="country"
          value={countryValue}
          onChange={(next) => setCountryValue(next as AdminProperty["country"])}
          options={countrySelectOptions}
        />
        <Field label="City">
          <input
            name="city"
            value={cityValue}
            onChange={(e) => setCityValue(e.target.value)}
            required
            className={control}
          />
        </Field>
        <Field label="Neighborhood">
          <input
            name="neighborhood"
            value={neighborhoodValue}
            onChange={(e) => setNeighborhoodValue(e.target.value)}
            required
            className={control}
          />
        </Field>
        <SelectField
          label="Transaction"
          name="transaction"
          value={transactionTypeValue}
          onChange={(next) => handleTransactionTypeChange(next as AdminProperty["transactionType"])}
          options={[
            { value: "sale", label: "Sale" },
            { value: "rent", label: "Rent" },
          ]}
        />
        <SelectField
          label="Property type"
          name="propertyType"
          value={propertyTypeValue}
          onChange={(next) => setPropertyTypeValue(next as AdminProperty["propertyType"])}
          options={propertyTypeSelectOptions}
        />
        <SelectField
          label="Status"
          name="status"
          defaultValue={property?.status ?? "available"}
          options={statusSelectOptions}
        />
      </div>
      <section className={sectionClass}>
        <div className="space-y-1">
          <h2 className={labelClass}>Price and specifications</h2>
          <p className="text-xs text-ink-muted">
            {isPerUnitMonthly
              ? `Office rentals are priced in EUR / ${areaUnit} / month (1 decimal, e.g. 16.5). Indicative AED and RON equivalents per ${areaUnit} / month are converted automatically.`
              : isPerUnitSale
                ? `Priced in EUR / ${areaUnit}. Indicative AED (Dubai) and RON (Romania) equivalents per ${areaUnit} are converted automatically every 12 hours.`
                : "EUR is required. Indicative AED (Dubai) and RON (Romania) equivalents are converted automatically every 12 hours."}
          </p>
        </div>
        {isOffice && (
          <label className="flex items-center gap-2 text-sm font-medium text-ink">
            <input
              type="checkbox"
              checked={variableSize}
              onChange={(event) => handleVariableSizeToggle(event.target.checked)}
              className="accent-accent"
            />
            Variable size
            <span className="text-xs font-normal text-ink-muted">
              (multiple available area options, e.g.{" "}
              {areaUnit === "sqft" ? "1500, 2500, 5000 sqft" : "500, 750, 1000 m²"})
            </span>
          </label>
        )}
        {isSale && (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-ink">Pricing basis</p>
            <div
              role="group"
              aria-label="Pricing basis"
              className="grid grid-cols-1 gap-2 sm:grid-cols-2"
            >
              {(
                [
                  { id: "total", label: "Total price (EUR)" },
                  { id: "per_unit", label: `Price per ${areaUnit} (EUR / ${areaUnit})` },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    setPriceBasis(option.id);
                    setError("");
                  }}
                  aria-pressed={effectivePriceBasis === option.id}
                  className={`rounded-[2px] border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                    effectivePriceBasis === option.id
                      ? "border-accent bg-accent-soft text-accent"
                      : "border-rule-strong bg-control text-ink-secondary hover:border-ink hover:text-ink"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {isOffice && variableSize && effectivePriceBasis === "total" && (
              <p className="text-xs text-ink-muted">
                Variable-size office sales are usually priced per {areaUnit} because each area option has a different total price.
              </p>
            )}
          </div>
        )}
        <div className={grid}>
          <NumberField
            name="priceEur"
            label={
              isPerUnitMonthly
                ? `Rate (EUR / ${areaUnit} / mo)`
                : isPerUnitSale
                  ? `Price per ${areaUnit} (EUR / ${areaUnit})`
                  : "Price (EUR)"
            }
            initial={property?.priceEur}
            required
            step={isPerUnitMonthly ? 0.1 : "any"}
            placeholder={
              isPerUnitMonthly
                ? "e.g. 16.5"
                : isPerUnitSale
                  ? areaUnit === "sqft"
                    ? "e.g. 1150"
                    : "e.g. 3200"
                  : undefined
            }
            minimum={isPerUnitMonthly ? 0.1 : 1}
          />
          {!(isOffice && variableSize) && (
            <NumberField
              name="usableArea"
              label={`Usable area (${areaUnit})`}
              initial={property?.usableArea}
              placeholder={areaUnit === "sqft" ? "e.g. 2400" : "e.g. 220"}
              required
              minimum={1}
            />
          )}
          <NumberField name="plotArea" label={`Plot area (${areaUnit}, optional)`} initial={property?.plotArea} />
          {!isOffice && (
            <>
              <NumberField name="rooms" label="Rooms" initial={property?.rooms ?? 0} required whole />
              <NumberField name="bathrooms" label="Bathrooms" initial={property?.bathrooms ?? 0} required whole />
            </>
          )}
          <TextField name="floor" label="Floor (optional)" initial={property?.floor} />
          <NumberField name="yearBuilt" label="Year built (optional)" initial={property?.yearBuilt} whole minimum={1} />
        </div>
        {isOffice && variableSize && (
          <div
            role="group"
            aria-labelledby="usable-area-options-label"
            className="space-y-3 rounded-[2px] border border-rule bg-canvas p-4"
          >
            <p id="usable-area-options-label" className="text-sm font-semibold text-ink">
              Usable area options ({areaUnit})
            </p>
            <div className="space-y-2">
              {sizeOptions.map((optionValue, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <input
                      type="number"
                      min={1}
                      step="any"
                      required={index === 0}
                      value={optionValue}
                      placeholder={
                        areaUnit === "sqft"
                          ? index === 0
                            ? "e.g. 1500"
                            : index === 1
                              ? "e.g. 2500"
                              : "e.g. 5000"
                          : index === 0
                            ? "e.g. 500"
                            : index === 1
                              ? "e.g. 750"
                              : "e.g. 1000"
                      }
                      aria-label={`Usable area option ${index + 1} (${areaUnit})`}
                      onChange={(event) => {
                        const next = [...sizeOptions];
                        next[index] = event.target.value;
                        setSizeOptions(next);
                        setError("");
                      }}
                      className={control + (areaUnit === "sqft" ? " pr-14" : " pr-11")}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink-muted">
                      {areaUnit}
                    </span>
                  </div>
                  {sizeOptions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setSizeOptions(sizeOptions.filter((_, idx) => idx !== index));
                        setError("");
                      }}
                      aria-label={`Remove option ${index + 1}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-rule-strong bg-control text-ink-secondary transition-colors hover:border-red-800 hover:text-red-800"
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setSizeOptions([...sizeOptions, ""])}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-dashed border-rule-strong bg-control px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Plus size={15} aria-hidden="true" />
                Add option
              </button>
            </div>
          </div>
        )}
        <label className="flex items-center gap-2 text-sm text-ink"><input type="checkbox" name="featured" defaultChecked={property?.featured} className="accent-accent" /> Feature on the country page</label>
      </section>
      <section className={sectionClass}>
        <AdminMapPicker
          country={countryValue}
          city={cityValue}
          neighborhood={neighborhoodValue}
          latitude={coords.latitude}
          longitude={coords.longitude}
          onChange={setCoords}
        />
      </section>
      <section className={sectionClass}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className={labelClass}>Description, amenities and photos</h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Add English copy (required) and optional Romanian translations. Blank Romanian fields fall back to English.
            </p>
          </div>
          <LanguageSwitch
            label="Listing copy language"
            language={copyLang}
            onChange={setCopyLang}
            hasRomanian={hasRomanianCopy}
          />
        </div>

        {copyLang === "en" ? (
          <div className="space-y-4">
            <Field label="Summary (English)">
              <textarea
                name="description"
                value={descriptionEn}
                onChange={(e) => setDescriptionEn(e.target.value)}
                required
                rows={2}
                className={control}
              />
            </Field>
            <Field label="Full description — English (one paragraph per line)">
              <textarea
                name="fullDescription"
                value={fullDescriptionEn}
                onChange={(e) => setFullDescriptionEn(e.target.value)}
                rows={4}
                className={control}
              />
            </Field>
            <Field label="Amenities — English (one per line)">
              <textarea
                name="features"
                value={featuresEn}
                onChange={(e) => setFeaturesEn(e.target.value)}
                rows={3}
                className={control}
              />
            </Field>
          </div>
        ) : (
          <div className="space-y-4 rounded-[2px] border border-rule bg-canvas p-4">
            <Field label="Property title — Romanian (optional)">
              <input
                name="titleRo"
                value={titleRo}
                onChange={(e) => setTitleRo(e.target.value)}
                placeholder={titleEn || "Romanian title"}
                className={control}
              />
            </Field>
            <Field label="Summary — Romanian (optional)">
              <textarea
                name="descriptionRo"
                value={descriptionRo}
                onChange={(e) => setDescriptionRo(e.target.value)}
                placeholder={descriptionEn || "Romanian summary"}
                rows={2}
                className={control}
              />
            </Field>
            <Field label="Full description — Romanian (one paragraph per line, optional)">
              <textarea
                name="fullDescriptionRo"
                value={fullDescriptionRo}
                onChange={(e) => setFullDescriptionRo(e.target.value)}
                placeholder="Enter Romanian paragraphs (leave blank to show English)"
                rows={4}
                className={control}
              />
            </Field>
            <Field label="Amenities — Romanian (one per line, optional)">
              <textarea
                name="featuresRo"
                value={featuresRo}
                onChange={(e) => setFeaturesRo(e.target.value)}
                placeholder="Enter Romanian amenities, one per line (leave blank to show English)"
                rows={3}
                className={control}
              />
            </Field>
          </div>
        )}

        <PhotoField
          label="Property photos"
          images={images}
          limit={MAX_PROPERTY_IMAGES}
          uploadKind="property"
          hint="JPEG, PNG, WebP or AVIF · up to 12 MB each · automatically watermarked"
          onChange={setImages}
          onBusy={setUploading}
        />
        <div className="space-y-3 pt-1">
          <label className="flex items-center gap-2 text-sm font-medium text-ink">
            <input
              type="checkbox"
              checked={hasVideos}
              onChange={(event) => setHasVideos(event.target.checked)}
              className="accent-accent"
            />
            Include property videos
            <span className="text-xs font-normal text-ink-muted">
              (watermarked · always shown last in the photo gallery)
            </span>
          </label>
          {hasVideos && (
            <VideoField
              videos={videos}
              limit={MAX_PROPERTY_VIDEOS}
              onChange={setVideos}
              onBusy={setUploading}
            />
          )}
        </div>
      </section>
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      <Actions label={pending ? "Saving…" : "Save property"} onCancel={onCancel} disabled={pending || uploading} />
    </form>
  );
}

interface ImportedFields {
  title: string;
  excerpt: string;
  body: string;
  cover: string;
  coverAlt: string;
}

function DocumentField({ language, needsCover, onImport, onBusy }: {
  language: string;
  needsCover: boolean;
  onImport: (fields: ImportedFields) => void;
  onBusy: (busy: boolean) => void;
}) {
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const working = Boolean(status) && status.endsWith("…");

  async function read(file: File | undefined) {
    if (!file || working) return;
    setError("");
    setStatus("Reading the document…");
    onBusy(true);
    try {
      const { title, subtitle, lines, images } = await importArticle(file);
      const urls: string[] = [];
      for (const [index, image] of images.entries()) {
        setStatus(`Uploading photo ${index + 1} of ${images.length}…`);
        const response = await fetch("/api/admin/upload?kind=article", { method: "POST", body: image.file });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        urls.push(result.url);
      }
      // A photo that opens the document stays in the body and is also used as the cover on cards.
      const opensWithPhoto = needsCover && imageIndex(lines[0] ?? "") === 0;
      const body = lines.map((line) => {
        const index = imageIndex(line);
        return index < 0 ? line : articleImageLine(urls[index], images[index].caption);
      });
      onImport({
        title,
        excerpt: subtitle,
        body: body.join("\n\n"),
        cover: opensWithPhoto ? urls[0] : "",
        coverAlt: opensWithPhoto ? plainText(images[0].caption).split(/\s*\b(?:Photo|Foto|Credit)\s*:/i)[0].slice(0, 240) : "",
      });
      setStatus(`Imported ${file.name}. Check the text and preview before saving.`);
    } catch (error) {
      setStatus("");
      setError(error instanceof Error && error.message ? error.message : "This document could not be read.");
    } finally {
      onBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function handleDrag(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (event.type === "drop") {
      setDragActive(false);
      void read(event.dataTransfer.files[0]);
    } else setDragActive(event.type !== "dragleave" || event.currentTarget.contains(event.relatedTarget as Node | null));
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={working}
        onClick={() => inputRef.current?.click()}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrag}
        className={`flex w-full flex-col items-center gap-1.5 rounded-[2px] border border-dashed px-4 py-6 text-center transition-colors ${
          dragActive ? "border-accent bg-accent-soft" : "border-rule-strong bg-canvas hover:border-accent"
        }`}
      >
        <FileText className="h-5 w-5 text-ink-muted" strokeWidth={1.5} />
        <span className="text-sm font-semibold text-ink">Drop a PDF or Word file here, or choose one</span>
        <span className="text-xs text-ink-muted">Fills the {language} version. Headings, key figures, photos and source links are placed in the article body · up to 40 MB</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        aria-label="Import a PDF or Word file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={(event) => void read(event.target.files?.[0])}
        className="hidden"
      />
      <p role="status" className="text-xs text-ink-secondary">{status}</p>
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
    </div>
  );
}

export function ArticleForm({ article, onSave, onCancel, pending }: {
  article?: AdminArticle;
  onSave: (item: unknown) => void;
  onCancel: () => void;
  pending: boolean;
}) {
  const [images, setImages] = useState(article?.coverImage ? [article.coverImage] : []);
  const [copyLang, setCopyLang] = useState<CopyLanguage>("en");
  const [copy, setCopy] = useState({
    en: {
      title: article?.title ?? "",
      excerpt: article?.excerpt ?? "",
      body: article?.content.join("\n\n") ?? "",
      pullQuote: article?.pullQuote ?? "",
    },
    ro: {
      title: article?.titleRo ?? "",
      excerpt: article?.excerptRo ?? "",
      body: article?.contentRo?.join("\n\n") ?? "",
      pullQuote: article?.pullQuoteRo ?? "",
    },
  });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const isRomanian = copyLang === "ro";
  const languageName = isRomanian ? "Romanian" : "English";
  const shown = copy[copyLang];
  const preview = useMemo(() => parseArticleBody(lines(shown.body)), [shown.body]);

  function editCopy(changes: Partial<typeof copy.en>, language = copyLang) {
    setCopy((current) => ({ ...current, [language]: { ...current[language], ...changes } }));
  }

  // The document fills the language that was selected when it was dropped.
  function fillFromDocument(fields: ImportedFields) {
    if (shown.body.trim() && !window.confirm(`Replace the current ${languageName} article body with the imported document?`)) return;
    setCopy((current) => {
      const previous = current[copyLang];
      return {
        ...current,
        [copyLang]: {
          ...previous,
          body: fields.body,
          title: previous.title.trim() ? previous.title : fields.title,
          excerpt: previous.excerpt.trim() ? previous.excerpt : fields.excerpt,
        },
      };
    });
    if (fields.cover) setImages([fields.cover]);
    const coverAlt = formRef.current?.elements.namedItem("coverAlt");
    if (fields.coverAlt && coverAlt instanceof HTMLInputElement && !coverAlt.value.trim()) coverAlt.value = fields.coverAlt;
  }

  // Text copied from Word or Google Docs keeps its headings, lists, tables and links.
  function pasteFormatted(event: ClipboardEvent<HTMLTextAreaElement>) {
    const html = event.clipboardData.getData("text/html");
    if (!/<(h[1-6]|li|table|a|b|strong)[\s>]|font-weight/i.test(html)) return;
    const { title, lines: pasted } = htmlToArticle(html);
    if (!pasted.length) return;
    event.preventDefault();
    const text = [title && `## ${title}`, ...pasted].filter(Boolean).join("\n\n");
    // insertText keeps the browser's undo history.
    if (!document.execCommand("insertText", false, text)) {
      const { selectionStart, selectionEnd } = event.currentTarget;
      editCopy({ body: shown.body.slice(0, selectionStart) + text + shown.body.slice(selectionEnd) });
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || uploading) return;
    const data = new FormData(event.currentTarget);
    const title = copy.en.title.trim();
    const excerpt = copy.en.excerpt.trim();
    const author = value(data, "author");
    const coverAlt = value(data, "coverAlt");
    const content = lines(copy.en.body);
    const contentRo = lines(copy.ro.body);
    if (!title || !excerpt || !author || !content.length) {
      if (!excerpt || !content.length) setCopyLang("en");
      setError("Enter a title, author, and English summary and article body.");
      return;
    }
    onSave({
      id: article?.id,
      published: value(data, "publication") === "published",
      title, excerpt, author, coverAlt, content,
      titleRo: copy.ro.title.trim() || undefined,
      excerptRo: copy.ro.excerpt.trim() || undefined,
      contentRo: contentRo.length ? contentRo : undefined,
      pullQuoteRo: copy.ro.pullQuote.trim() || undefined,
      slug: value(data, "slug") || slugFrom(title),
      category: value(data, "category"),
      relatedCountry: value(data, "relatedCountry") || undefined,
      pullQuote: copy.en.pullQuote.trim(),
      coverImage: images[0] ?? "",
      readingTimeMinutes: number(data, "readingTime") ?? Math.max(1, Math.ceil(content.map(plainText).join(" ").split(/\s+/).length / 220)),
      publishedAt: value(data, "publishedAt") || new Date().toISOString().slice(0, 10),
    });
  }

  return (
    <form ref={formRef} onSubmit={submit} onChange={() => setError("")} className="space-y-5">
      <Field label="Article title (English)">
        <input name="title" value={copy.en.title} onChange={(event) => editCopy({ title: event.target.value }, "en")} required className={control} />
      </Field>
      <div className={grid}>
        <PublicationField published={article?.published} />
        <TextField name="slug" label="URL slug (optional)" initial={article?.slug} />
        <TextField name="author" label="Author" initial={article?.author ?? "Premium East8 Insights"} required />
        <SelectField
          label="Category"
          name="category"
          defaultValue={article?.category ?? "Investment Guides"}
          options={categorySelectOptions}
        />
        <SelectField
          label="Related country (optional)"
          name="relatedCountry"
          defaultValue={article?.relatedCountry ?? ""}
          options={[{ value: "", label: "None" }, ...countrySelectOptions]}
        />
        <Field label="Publication date"><input name="publishedAt" type="date" defaultValue={article?.publishedAt.slice(0, 10) ?? new Date().toISOString().slice(0, 10)} required className={control} /></Field>
        <NumberField name="readingTime" label="Reading time (minutes, optional)" initial={article?.readingTimeMinutes} minimum={1} whole />
      </div>
      <section className={sectionClass}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className={labelClass}>Article content</h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Add English copy (required) and an optional Romanian translation. Blank Romanian fields fall back to English.
            </p>
          </div>
          <LanguageSwitch
            label="Article language"
            language={copyLang}
            onChange={setCopyLang}
            hasRomanian={Object.values(copy.ro).some((text) => text.trim())}
          />
        </div>
        <DocumentField language={languageName} needsCover={!images.length} onImport={fillFromDocument} onBusy={setUploading} />
        {isRomanian && (
          <Field label="Article title — Romanian (optional)">
            <input
              name="titleRo"
              value={shown.title}
              onChange={(event) => editCopy({ title: event.target.value })}
              placeholder={copy.en.title || "Romanian title"}
              className={control}
            />
          </Field>
        )}
        <Field label={isRomanian ? "Summary — Romanian (optional)" : "Summary (English)"}>
          <textarea
            name={isRomanian ? "excerptRo" : "excerpt"}
            value={shown.excerpt}
            onChange={(event) => editCopy({ excerpt: event.target.value })}
            placeholder={isRomanian ? copy.en.excerpt || "Romanian summary" : undefined}
            required={!isRomanian}
            rows={2}
            className={control}
          />
        </Field>
        <Field label={`Article body — ${languageName} (one paragraph per line${isRomanian ? ", optional" : ""})`}>
          <textarea
            key={copyLang}
            name={isRomanian ? "contentRo" : "content"}
            value={shown.body}
            onChange={(event) => editCopy({ body: event.target.value })}
            onPaste={pasteFormatted}
            placeholder={isRomanian ? "Enter the Romanian article (leave blank to show English)" : undefined}
            required={!isRomanian}
            rows={18}
            className={control}
          />
        </Field>
        <p className="text-xs leading-relaxed text-ink-muted">
          Start a line with <code>## </code> for a heading, <code>### </code> for a smaller heading or <code>- </code> for a list item.
          Use <code>**bold**</code> for emphasis and <code>value | label | period</code> on consecutive lines for key figures.
        </p>
        {preview.length > 0 && (
          <details className="rounded-[2px] border border-rule">
            <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-ink">Preview the {languageName} article body</summary>
            <div className="border-t border-rule px-4 py-6 sm:px-6">
              <div className="mx-auto max-w-[40rem]"><ArticleBody blocks={preview} /></div>
            </div>
          </details>
        )}
        <Field label={`Pull quote — ${languageName} (optional)`}>
          <textarea
            name={isRomanian ? "pullQuoteRo" : "pullQuote"}
            value={shown.pullQuote}
            onChange={(event) => editCopy({ pullQuote: event.target.value })}
            rows={2}
            className={control}
          />
        </Field>
        <PhotoField
          label="Cover image"
          images={images}
          limit={1}
          uploadKind="article"
          hint="Shown on article cards, not on the article page. Use a photo at least 1600 pixels wide rather than a chart"
          onChange={setImages}
          onBusy={setUploading}
        />
        <TextField name="coverAlt" label="Cover image description" initial={article?.coverAlt} />
      </section>
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      <Actions label={pending ? "Saving…" : "Save article"} onCancel={onCancel} disabled={pending || uploading} />
    </form>
  );
}

function normalizeOptionalUrl(raw: string) {
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw}`;
}

export function AdvisorForm({ advisor, onSave, onCancel, pending }: {
  advisor: AdvisorProfile;
  onSave: (item: unknown) => void;
  onCancel: () => void;
  pending: boolean;
}) {
  const [photos, setPhotos] = useState(advisor.photo ? [advisor.photo] : []);
  const [uploading, setUploading] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || uploading) return;
    const data = new FormData(event.currentTarget);
    onSave({
      name: value(data, "name"),
      role: value(data, "role"),
      office: value(data, "office"),
      email: value(data, "email"),
      phone: value(data, "phone"),
      whatsapp: value(data, "whatsapp"),
      bio: value(data, "bio"),
      linkedin: normalizeOptionalUrl(value(data, "linkedin")),
      facebook: normalizeOptionalUrl(value(data, "facebook")),
      photo: photos[0] ?? "",
    });
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <PhotoField
        label="Advisor portrait photo (optional)"
        images={photos}
        limit={1}
        uploadKind="advisor"
        aspect="portrait"
        hint="Vertical rectangle portrait recommended (3:4) · JPEG, PNG, WebP or AVIF, up to 12 MB"
        onChange={setPhotos}
        onBusy={setUploading}
      />
      <div className={grid}>
        <TextField name="name" label="Name" initial={advisor.name} required />
        <TextField name="role" label="Role" initial={advisor.role} required />
      </div>
      <TextField
        name="bio"
        label="Experience & short bio (optional)"
        initial={advisor.bio}
        multiline={2}
      />
      <section className={sectionClass}>
        <h2 className={labelClass}>Direct contact &amp; socials</h2>
        <div className={grid}>
          <TextField name="office" label="Office (optional)" initial={advisor.office} />
          <TextField name="email" label="Public email (optional)" initial={advisor.email} />
          <TextField name="phone" label="Phone (optional)" initial={advisor.phone} />
          <TextField name="whatsapp" label="WhatsApp digits with country code (optional)" initial={advisor.whatsapp} />
          <TextField name="linkedin" label="LinkedIn URL (optional)" initial={advisor.linkedin} />
          <TextField name="facebook" label="Facebook URL (optional)" initial={advisor.facebook} />
        </div>
      </section>
      <Actions label={pending ? "Saving…" : "Save profile"} onCancel={onCancel} disabled={pending || uploading} />
    </form>
  );
}

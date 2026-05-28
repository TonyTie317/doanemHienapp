import { promises as fs } from "fs";
import path from "path";
import type {
  CustomerProfile,
  Embassy,
  FaqItem,
  ImosHotline,
  Itinerary,
  LocalSuggestion,
  Phrase,
  Tour,
  TourContext,
} from "./types";

export class MockDataError extends Error {
  constructor(message: string, public filePath?: string) {
    super(filePath ? `${message} (file: ${filePath})` : message);
    this.name = "MockDataError";
  }
}

const MOCK_ROOT = path.join(process.cwd(), "data", "mock");

const cache = {
  tours: null as Tour[] | null,
  hotlines: null as ImosHotline | null,
  embassies: null as Embassy[] | null,
  itineraries: new Map<string, Itinerary>(),
  customers: new Map<string, CustomerProfile[]>(),
  suggestions: new Map<string, LocalSuggestion[]>(),
  faq: new Map<string, FaqItem[]>(),
  phrases: new Map<string, Phrase[]>(),
};

async function readJson<T>(file: string): Promise<T> {
  try {
    const raw = await fs.readFile(file, "utf8");
    return JSON.parse(raw) as T;
  } catch (err) {
    throw new MockDataError(
      `Cannot read mock file: ${(err as Error).message}`,
      file
    );
  }
}

export async function loadTours(): Promise<Tour[]> {
  if (cache.tours) return cache.tours;
  const data = await readJson<Tour[]>(path.join(MOCK_ROOT, "tours.json"));
  if (!Array.isArray(data) || data.length === 0) {
    throw new MockDataError("tours.json must be a non-empty array");
  }
  cache.tours = data;
  return data;
}

export async function loadHotlines(): Promise<ImosHotline> {
  if (cache.hotlines) return cache.hotlines;
  const data = await readJson<{ imos: ImosHotline }>(
    path.join(MOCK_ROOT, "hotlines.json")
  );
  if (!data?.imos?.phone) {
    throw new MockDataError("hotlines.json missing imos.phone");
  }
  cache.hotlines = data.imos;
  return data.imos;
}

export async function loadEmbassies(): Promise<Embassy[]> {
  if (cache.embassies) return cache.embassies;
  const data = await readJson<Embassy[]>(path.join(MOCK_ROOT, "embassies.json"));
  cache.embassies = data;
  return data;
}

async function loadItinerary(tourId: string): Promise<Itinerary> {
  const cached = cache.itineraries.get(tourId);
  if (cached) return cached;
  const data = await readJson<Itinerary>(
    path.join(MOCK_ROOT, "itineraries", `${tourId}.json`)
  );
  if (data.tourId !== tourId) {
    throw new MockDataError(
      `Itinerary tourId mismatch: expected ${tourId}, got ${data.tourId}`
    );
  }
  cache.itineraries.set(tourId, data);
  return data;
}

async function loadCustomers(tourId: string): Promise<CustomerProfile[]> {
  const cached = cache.customers.get(tourId);
  if (cached) return cached;
  const data = await readJson<CustomerProfile[]>(
    path.join(MOCK_ROOT, "customers", `${tourId}.json`)
  );
  cache.customers.set(tourId, data);
  return data;
}

async function loadSuggestions(tourId: string): Promise<LocalSuggestion[]> {
  const cached = cache.suggestions.get(tourId);
  if (cached) return cached;
  const data = await readJson<LocalSuggestion[]>(
    path.join(MOCK_ROOT, "suggestions", `${tourId}.json`)
  );
  cache.suggestions.set(tourId, data);
  return data;
}

async function loadFaq(country: string): Promise<FaqItem[]> {
  const cached = cache.faq.get(country);
  if (cached) return cached;
  const data = await readJson<FaqItem[]>(
    path.join(MOCK_ROOT, "faq", `${country}.json`)
  );
  cache.faq.set(country, data);
  return data;
}

export async function loadPhrases(lang: string): Promise<Phrase[]> {
  const cached = cache.phrases.get(lang);
  if (cached) return cached;
  const data = await readJson<Phrase[]>(
    path.join(MOCK_ROOT, "phrases", `${lang}.json`)
  );
  cache.phrases.set(lang, data);
  return data;
}

export async function loadTourContext(tourId: string): Promise<TourContext> {
  const tours = await loadTours();
  const tour = tours.find((t) => t.id === tourId);
  if (!tour) {
    throw new MockDataError(`Tour not found: ${tourId}`);
  }
  const [itinerary, customers, suggestions, faq, embassies, imos] =
    await Promise.all([
      loadItinerary(tourId),
      loadCustomers(tourId),
      loadSuggestions(tourId),
      loadFaq(tour.country),
      loadEmbassies(),
      loadHotlines(),
    ]);
  const embassy = embassies.find((e) => e.country === tour.country) ?? null;
  return { tour, itinerary, customers, suggestions, faq, embassy, imos };
}

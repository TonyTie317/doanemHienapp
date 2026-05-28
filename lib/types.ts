export type Region = "SEA" | "EA" | "EE_RU";

export type Tour = {
  id: string;
  name: string;
  country: string;
  countryName: string;
  region: Region;
  startDate: string;
  totalDays: number;
  current_day_index: number;
  destinationLanguages: string[];
  guide: { name: string; phone: string };
  hotelOfDay: Record<string, { name: string; address: string }>;
};

export type ItineraryItem = {
  time: string;
  location: string;
  activity: string;
  note?: string;
};

export type ItineraryDay = {
  dayIndex: number;
  title: string;
  items: ItineraryItem[];
  meetingPoint?: { time: string; location: string };
};

export type Itinerary = {
  tourId: string;
  days: ItineraryDay[];
};

export type FaqTopic = "visa" | "luggage" | "weather" | "currency" | "culture" | "other";

export type FaqItem = {
  id: string;
  country: string;
  topic: FaqTopic;
  keywords: string[];
  question: string;
  answer: string;
  seasonal?: {
    season: "spring" | "summer" | "autumn" | "winter";
    tempRange: string;
  };
};

export type CustomerProfile = {
  id: string;
  tourId: string;
  fullName: string;
  phone: string;
  roomNumber?: string;
  busPlate?: string;
  guideName: string;
  guidePhone: string;
};

export type SuggestionType = "food" | "shopping" | "pharmacy";

export type LocalSuggestion = {
  id: string;
  tourId: string;
  type: SuggestionType;
  name: string;
  address: string;
  nearHotelOfDay: number;
  distanceMeters: number;
  note?: string;
};

export type Phrase = {
  id: string;
  category: "shopping" | "directions" | "food" | "medical" | "general";
  vi: string;
  target: string;
  latin?: string;
  normalizedVi: string;
};

export type ImosHotline = {
  name: string;
  phone: string;
  note?: string;
};

export type Embassy = {
  country: string;
  city: string;
  address: string;
  phone: string;
};

export type SosCardPayload = {
  tour: { id: string; name: string; countryName: string };
  imos: { name: string; phone: string };
  guide: { name: string; phone: string };
  embassy: { city: string; address: string; phone: string } | null;
};

export type ItineraryPayload = {
  dayIndex: number;
  title: string;
  items: ItineraryItem[];
  meetingPoint?: { time: string; location: string };
};

export type TranslationPayload = {
  sourceLang: string;
  targetLang: string;
  sourceText: string;
  targetText: string;
  latin?: string;
  auto: boolean;
};

export type HandoffPayload = {
  hotline: { name: string; phone: string };
};

export type ChatResponse =
  | { kind: "text"; text: string; outOfScope: boolean }
  | { kind: "sos"; payload: SosCardPayload; outOfScope: false }
  | { kind: "itinerary"; payload: ItineraryPayload; outOfScope: false }
  | { kind: "profile"; payload: CustomerProfile; outOfScope: false }
  | { kind: "profile_choices"; payload: CustomerProfile[]; outOfScope: false }
  | { kind: "suggestions"; payload: LocalSuggestion[]; outOfScope: false }
  | { kind: "translation"; payload: TranslationPayload; outOfScope: boolean }
  | { kind: "need_identity"; reason: "personal_lookup"; outOfScope: false }
  | { kind: "apology"; text: string; outOfScope: true };

export type TourContext = {
  tour: Tour;
  itinerary: Itinerary;
  customers: CustomerProfile[];
  suggestions: LocalSuggestion[];
  faq: FaqItem[];
  embassy: Embassy | null;
  imos: ImosHotline;
};

export type RouterInput = {
  tourId: string;
  message: string;
  identity?: { kind: "phone" | "code"; value: string };
  ctx: TourContext;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant" | "system";
  kind:
    | "text"
    | "sos"
    | "itinerary"
    | "profile"
    | "profile_choices"
    | "suggestions"
    | "translation"
    | "handoff"
    | "need_identity"
    | "apology";
  payload: unknown;
  createdAt: number;
};

export type ChatSession = {
  tourId: string;
  currentDayIndex: number;
  identity?: { kind: "phone" | "code"; value: string };
  outOfScopeStreak: number;
  messages: ChatMessage[];
};

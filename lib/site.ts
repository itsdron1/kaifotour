import type { Localized } from "@/lib/i18n";

interface GoogleMapsConfig {
  /** src для iframe: подходит и код из «Встраивание карт», и форма maps.google.com/maps?...&output=embed */
  embedSrc: string;
  /** Обычная ссылка на точку для кнопки «Открыть в Google Картах» */
  placeUrl: string;
  /** Ссылка «Оставить отзыв» из профиля компании. Пустая — ссылку не показываем */
  reviewUrl: string;
  /** Координаты точки «широта,долгота» для маршрута и JSON-LD */
  destination: string;
}

/** Точка KAIFO на карте: координаты из ссылки профиля компании в Google */
const googleMaps: GoogleMapsConfig = {
  embedSrc:
    "https://maps.google.com/maps?q=KAIFO%20Bali%20%7C%20Tours%20%26%20Activities&ll=-8.8018513,115.2129072&z=16&output=embed",
  placeUrl: "https://maps.app.goo.gl/HK4zf7YeTPh8icdv6",
  reviewUrl: "",
  destination: "-8.8018513,115.2129072",
};

/** Адрес точки из профиля компании в Google. Пустой — в подписи под картой только название */
const address: Localized = {
  en: "Ithon Mart Kuruksetra, Jl. Kuruksetra, Benoa, Kuta Selatan, Badung Regency, Bali 80361, Indonesia",
  id: "Ithon Mart Kuruksetra, Jl. Kuruksetra, Benoa, Kec. Kuta Sel., Kabupaten Badung, Bali 80361, Indonesia",
  ru: "Ithon Mart Kuruksetra, Jl. Kuruksetra, Беноа, Кута-Селатан, Бадунг, Бали 80361, Индонезия",
};

/**
 * Рейтинг Google: бейдж показываем только с реальными цифрами.
 * Снято с профиля вручную 24.09.2026 и вручную же обновляется.
 * Как только в окружении появятся GOOGLE_PLACE_ID и GOOGLE_PLACES_API_KEY,
 * lib/google-reviews.ts начнёт присылать свежие цифры и эти перекроет.
 */
const googleRating = { value: 5, count: 11 } as { value: number; count: number } | null;

/**
 * Цифры для секции «Мы создаём маршруты…». Число гостей подтвердил заказчик 21.10.2026.
 * Меняется только по данным заказчика; null — показатель скрыт.
 */
const stats = {
  /** Выводится с «+» и по правилам языка: 1,000+ / 1 000+ / 1.000+ */
  guests: 1000 as number | null,
};

/** Часы работы по времени Бали (UTC+8): отвечаем и принимаем брони каждый день */
const openingHours = {
  opens: "08:00",
  closes: "20:00",
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
};

/**
 * Адрес сайта: рабочий — с www, адрес без www Vercel переадресует сюда (308).
 * От него считаются metadataBase, canonical, og:url, sitemap, robots и JSON-LD,
 * поэтому адрес без www в коде больше нигде писать не нужно.
 */
export const SITE_URL = "https://www.kaifotour-bali.com";

/**
 * Ресурсы Google Analytics 4: каждый получает свой config, события без send_to уходят во все сразу.
 * Первый — старый ресурс, на его событиях держатся конверсии; второй — новый.
 * ID публичные, они и так видны в коде каждой страницы
 */
export const GA_MEASUREMENT_IDS = ["G-JPJBY0H6VS", "G-BR1QNXNDMP"] as const;

/**
 * Хосты, на которых грузится аналитика (GA4 или GTM). На localhost, *.vercel.app
 * и любых других адресах её нет, чтобы тестовые заходы не попадали в статистику.
 */
export const ANALYTICS_HOSTS = ["www.kaifotour-bali.com", "kaifotour-bali.com"];

/**
 * Телефон компании. Тот же номер принимает WhatsApp, поэтому wa.me берёт цифры отсюда.
 * Номер текстом стоит в шапке, блоке контактов и футере: по нему Google Ads подтверждает кнопку звонка
 */
const phone = {
  display: "+62 851-9010-1270",
  e164: "+6285190101270",
};

/** Подтверждённые контакты и бренд (docs/tz-main.md, раздел 2) */
export const site = {
  name: "KAIFO",
  url: SITE_URL,
  /** Палитра из docs/tz-main.md, раздел 4: "deep-ocean-brass" | "basalt-copper" | "jungle-gold" */
  palette: "deep-ocean-brass",
  /** Цвет интерфейса браузера на мобильных = тёмная база палитры */
  themeColor: "#0F2230",
  phone,
  whatsapp: {
    display: phone.display,
    /** Для wa.me: только цифры, без плюса */
    number: phone.e164.slice(1),
  },
  instagram: {
    handle: "@kaifo.bali",
    url: "https://instagram.com/kaifo.bali",
  },
  email: "kaifotourbali@gmail.com",
  googleMaps,
  address,
  googleRating,
  stats,
  openingHours,
} as const;

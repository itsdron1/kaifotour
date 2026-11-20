import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * Политика конфиденциальности на трёх языках. Описывает только то, что реально есть на сайте:
 * GA4 с баннером согласия (lib/analytics.ts), Vercel Web Analytics, карту Google в отзывах,
 * форму «Plan Your Bali Trip», которая ничего не хранит и открывает WhatsApp.
 * Если на сайте появится новый сервис (Google Ads, GTM, пиксель), его нужно описать здесь на всех языках
 * и сдвинуть дату updated.
 */

/** Кусок текста: строка или ссылка. Внешние ссылки открываются в новой вкладке */
export type PolicyInline = string | { text: string; href: string };
export type PolicyBlock = { paragraph: PolicyInline[] } | { list: PolicyInline[][] };

export interface PolicySection {
  title: string;
  blocks: PolicyBlock[];
}

export interface PrivacyPolicy {
  updated: string;
  description: string;
  sections: PolicySection[];
}

const email = { text: site.email, href: `mailto:${site.email}` };
const adsSettings = { text: "adssettings.google.com", href: "https://adssettings.google.com" };
const gaOptOut = { text: "tools.google.com/dlpage/gaoptout", href: "https://tools.google.com/dlpage/gaoptout" };
const partnerSites = {
  text: "policies.google.com/technologies/partner-sites",
  href: "https://policies.google.com/technologies/partner-sites",
};

const en: PrivacyPolicy = {
  updated: "Last updated: 20 November 2026",
  description:
    "How KAIFO collects and uses your data: requests via WhatsApp and email, Google Analytics, cookies and your choices.",
  sections: [
    {
      title: "Who we are",
      blocks: [
        {
          paragraph: [
            `This Privacy Policy explains how KAIFO, a tour and activity organiser in Bali, Indonesia ("we", "us"), collects and uses personal information when you visit kaifotour-bali.com or contact us to book a tour. Our address: ${site.address.en}. Email: `,
            email,
            ".",
          ],
        },
      ],
    },
    {
      title: "Information we collect",
      blocks: [
        {
          list: [
            [
              "What you send us via WhatsApp, email, Instagram or phone: your name, phone number or account name, travel dates, number of guests, hotel or pick-up location, and any wishes or questions.",
            ],
            [
              'The "Plan Your Bali Trip" form: your name, dates and the type of trip. The website does not store this data: the form opens WhatsApp with a ready message, and you decide whether to send it.',
            ],
            [
              "Technical data: pages visited, device and browser type, approximate location and how you arrived at our site. It is collected by analytics tools described in the section on cookies below.",
            ],
            [
              "Our hosting provider Vercel processes technical request data, such as IP address, to deliver the website and keep it secure.",
            ],
          ],
        },
      ],
    },
    {
      title: "How we use your information",
      blocks: [
        {
          list: [
            ["To answer your questions, put together a tour and confirm the price"],
            ["To arrange your booking, pick-up and transfer"],
            ["To contact you via WhatsApp, email or phone about your booking"],
            ["To understand how the website is used, improve it and measure our advertising (aggregated statistics)"],
          ],
        },
      ],
    },
    {
      title: "Cookies, analytics and advertising",
      blocks: [
        {
          paragraph: [
            "We use Google Analytics to understand how visitors use our website and to measure and improve our advertising. This service uses cookies and similar technologies to collect information such as pages visited, device and browser type, approximate location and how you arrived at our site.",
          ],
        },
        {
          paragraph: [
            "We use Google Analytics features based on advertising, including Google signals, demographics and interests reporting, and remarketing. This means Google may associate your visit with your Google account if you are signed in and have enabled ad personalization, and we may show you our ads on other websites after you visit our site. Google signals data is used only in aggregated form; we never receive information that identifies you personally.",
          ],
        },
        {
          paragraph: [
            "Google Analytics cookies are set only after you click \"Accept\" in the cookie banner. Without your consent the website works the same. We also use Vercel Web Analytics, which counts visits without cookies. The Google Map in the reviews section is loaded from Google, and Google may set its own cookies there.",
          ],
        },
        {
          paragraph: [
            'Our own cookies: kaifo_consent remembers your choice in the cookie banner for 6 months; NEXT_LOCALE remembers the language you selected for 1 year.',
          ],
        },
        { paragraph: ["You can control this at any time:"] },
        {
          list: [
            ['Change your choice in the cookie banner: "Cookie settings" link at the bottom of every page.'],
            ["Manage or turn off personalized ads in your Google account: ", adsSettings],
            ["Opt out of Google Analytics on all websites: ", gaOptOut],
            ["Block or delete cookies in your browser settings."],
          ],
        },
        { paragraph: ["To learn how Google uses information from sites that use its services, visit: ", partnerSites] },
      ],
    },
    {
      title: "Sharing",
      blocks: [
        {
          paragraph: [
            "We do not sell your personal data. We share it only as far as needed to run the website and your tour: with Google (analytics, maps), Vercel (hosting), the guides and drivers who carry out your tour, and when Indonesian law requires it.",
          ],
        },
      ],
    },
    {
      title: "WhatsApp and Instagram",
      blocks: [
        {
          paragraph: [
            "We mostly communicate with guests on WhatsApp. Messages you send us there or on Instagram are also subject to the privacy terms of these services (Meta Platforms).",
          ],
        },
      ],
    },
    {
      title: "Retention and your rights",
      blocks: [
        {
          paragraph: [
            "We keep booking correspondence as long as needed to organise the tour and meet legal requirements. You may ask us to show, correct or delete your personal data, and you may withdraw your consent to cookies at any time. Write to ",
            email,
            ".",
          ],
        },
      ],
    },
    {
      title: "Changes to this policy",
      blocks: [
        {
          paragraph: [
            "We may update this policy when the website or our services change. The date of the latest version is shown at the top of this page.",
          ],
        },
      ],
    },
  ],
};

const ru: PrivacyPolicy = {
  updated: "Последнее обновление: 20 ноября 2026",
  description:
    "Как KAIFO собирает и использует ваши данные: заявки в WhatsApp и по почте, Google Analytics, cookie и ваш выбор.",
  sections: [
    {
      title: "Кто мы",
      blocks: [
        {
          paragraph: [
            `Эта политика конфиденциальности объясняет, как KAIFO, организатор туров и активностей на Бали, Индонезия («мы»), собирает и использует персональные данные, когда вы заходите на kaifotour-bali.com или связываетесь с нами, чтобы забронировать тур. Наш адрес: ${site.address.ru}. Почта: `,
            email,
            ".",
          ],
        },
      ],
    },
    {
      title: "Какие данные мы собираем",
      blocks: [
        {
          list: [
            [
              "То, что вы присылаете нам в WhatsApp, по почте, в Instagram или по телефону: имя, номер телефона или имя аккаунта, даты поездки, число гостей, отель или место встречи, пожелания и вопросы.",
            ],
            [
              "Форма «Спланируйте поездку на Бали»: имя, даты и тип поездки. Сайт эти данные не хранит: форма открывает WhatsApp с готовым сообщением, и отправлять его или нет, решаете вы.",
            ],
            [
              "Технические данные: просмотренные страницы, тип устройства и браузера, примерное местоположение и источник перехода на сайт. Их собирают сервисы аналитики, описанные ниже в разделе про cookie.",
            ],
            [
              "Хостинг Vercel обрабатывает технические данные запросов, например IP-адрес, чтобы показывать сайт и защищать его.",
            ],
          ],
        },
      ],
    },
    {
      title: "Как мы используем данные",
      blocks: [
        {
          list: [
            ["Чтобы ответить на ваши вопросы, подобрать тур и подтвердить цену"],
            ["Чтобы оформить бронь, встречу и трансфер"],
            ["Чтобы связаться с вами по поводу брони в WhatsApp, по почте или по телефону"],
            ["Чтобы понимать, как пользуются сайтом, улучшать его и оценивать нашу рекламу (обобщённая статистика)"],
          ],
        },
      ],
    },
    {
      title: "Cookie, аналитика и реклама",
      blocks: [
        {
          paragraph: [
            "Мы используем Google Analytics, чтобы понимать, как посетители пользуются нашим сайтом, а также измерять и улучшать нашу рекламу. Этот сервис использует cookie и похожие технологии и собирает такие данные, как просмотренные страницы, тип устройства и браузера, примерное местоположение и источник перехода на сайт.",
          ],
        },
        {
          paragraph: [
            "Мы используем рекламные функции Google Analytics, включая Google Signals, отчёты по демографии и интересам, а также ремаркетинг. Это значит, что Google может связать ваш визит с вашим аккаунтом Google, если вы вошли в него и включили персонализацию рекламы, а мы можем показывать вам нашу рекламу на других сайтах после посещения нашего. Данные Google Signals используются только в обобщённом виде; мы никогда не получаем сведений, позволяющих установить вашу личность.",
          ],
        },
        {
          paragraph: [
            "Cookie Google Analytics ставятся только после того, как вы нажмёте «Принять» в баннере cookie. Без согласия сайт работает так же. Ещё мы используем Vercel Web Analytics: он считает посещения без cookie. Карта Google в разделе отзывов загружается с серверов Google, и Google может ставить там свои cookie.",
          ],
        },
        {
          paragraph: [
            "Наши собственные cookie: kaifo_consent запоминает ваш выбор в баннере cookie на 6 месяцев, NEXT_LOCALE запоминает выбранный язык на 1 год.",
          ],
        },
        { paragraph: ["Вы можете управлять этим в любой момент:"] },
        {
          list: [
            ["Изменить выбор в баннере cookie: ссылка «Настройки cookie» внизу каждой страницы."],
            ["Настроить или отключить персонализированную рекламу в аккаунте Google: ", adsSettings],
            ["Отказаться от Google Analytics на всех сайтах: ", gaOptOut],
            ["Заблокировать или удалить cookie в настройках браузера."],
          ],
        },
        { paragraph: ["Как Google использует информацию с сайтов, которые пользуются его сервисами: ", partnerSites] },
      ],
    },
    {
      title: "Передача данных",
      blocks: [
        {
          paragraph: [
            "Мы не продаём ваши персональные данные. Мы передаём их только в той мере, в какой это нужно для работы сайта и вашего тура: Google (аналитика, карты), Vercel (хостинг), гидам и водителям, которые проводят ваш тур, а также если этого требует законодательство Индонезии.",
          ],
        },
      ],
    },
    {
      title: "WhatsApp и Instagram",
      blocks: [
        {
          paragraph: [
            "С гостями мы чаще всего общаемся в WhatsApp. На сообщения, которые вы присылаете нам там или в Instagram, распространяются и правила конфиденциальности этих сервисов (Meta Platforms).",
          ],
        },
      ],
    },
    {
      title: "Хранение и ваши права",
      blocks: [
        {
          paragraph: [
            "Мы храним переписку о бронировании столько, сколько нужно, чтобы организовать тур и выполнить требования закона. Вы можете попросить показать, исправить или удалить ваши персональные данные, а также в любой момент отозвать согласие на cookie. Пишите на ",
            email,
            ".",
          ],
        },
      ],
    },
    {
      title: "Изменения политики",
      blocks: [
        {
          paragraph: [
            "Мы можем обновлять эту политику, когда меняются сайт или наши услуги. Дата последней версии указана в начале страницы.",
          ],
        },
      ],
    },
  ],
};

const id: PrivacyPolicy = {
  updated: "Terakhir diperbarui: 20 November 2026",
  description:
    "Cara KAIFO mengumpulkan dan menggunakan data Anda: permintaan melalui WhatsApp dan email, Google Analytics, cookie, dan pilihan Anda.",
  sections: [
    {
      title: "Tentang kami",
      blocks: [
        {
          paragraph: [
            `Kebijakan Privasi ini menjelaskan cara KAIFO, penyelenggara tur dan aktivitas di Bali, Indonesia ("kami"), mengumpulkan dan menggunakan informasi pribadi saat Anda mengunjungi kaifotour-bali.com atau menghubungi kami untuk memesan tur. Alamat kami: ${site.address.id}. Email: `,
            email,
            ".",
          ],
        },
      ],
    },
    {
      title: "Informasi yang kami kumpulkan",
      blocks: [
        {
          list: [
            [
              "Apa yang Anda kirimkan kepada kami melalui WhatsApp, email, Instagram, atau telepon: nama, nomor telepon atau nama akun, tanggal perjalanan, jumlah tamu, hotel atau lokasi penjemputan, serta keinginan dan pertanyaan Anda.",
            ],
            [
              "Formulir \"Rencanakan Perjalanan Bali Anda\": nama, tanggal, dan jenis perjalanan. Situs tidak menyimpan data ini: formulir membuka WhatsApp dengan pesan yang sudah disiapkan, dan Anda yang memutuskan apakah akan mengirimnya.",
            ],
            [
              "Data teknis: halaman yang dikunjungi, jenis perangkat dan browser, perkiraan lokasi, serta bagaimana Anda sampai ke situs kami. Data ini dikumpulkan oleh layanan analitik yang dijelaskan di bagian tentang cookie di bawah.",
            ],
            [
              "Penyedia hosting kami, Vercel, memproses data teknis permintaan, seperti alamat IP, untuk menampilkan situs dan menjaga keamanannya.",
            ],
          ],
        },
      ],
    },
    {
      title: "Cara kami menggunakan informasi Anda",
      blocks: [
        {
          list: [
            ["Untuk menjawab pertanyaan Anda, menyusun tur, dan mengonfirmasi harga"],
            ["Untuk mengatur pemesanan, penjemputan, dan transfer"],
            ["Untuk menghubungi Anda tentang pemesanan melalui WhatsApp, email, atau telepon"],
            ["Untuk memahami cara situs digunakan, memperbaikinya, dan mengukur iklan kami (statistik agregat)"],
          ],
        },
      ],
    },
    {
      title: "Cookie, analitik, dan iklan",
      blocks: [
        {
          paragraph: [
            "Kami menggunakan Google Analytics untuk memahami cara pengunjung menggunakan situs kami serta untuk mengukur dan meningkatkan iklan kami. Layanan ini menggunakan cookie dan teknologi serupa untuk mengumpulkan informasi seperti halaman yang dikunjungi, jenis perangkat dan browser, perkiraan lokasi, serta bagaimana Anda sampai ke situs kami.",
          ],
        },
        {
          paragraph: [
            "Kami menggunakan fitur Google Analytics berbasis iklan, termasuk Google Signals, laporan demografi dan minat, serta pemasaran ulang (remarketing). Artinya, Google dapat mengaitkan kunjungan Anda dengan akun Google Anda jika Anda masuk dan mengaktifkan personalisasi iklan, dan kami dapat menampilkan iklan kami kepada Anda di situs lain setelah Anda mengunjungi situs kami. Data Google Signals hanya digunakan dalam bentuk agregat; kami tidak pernah menerima informasi yang mengidentifikasi Anda secara pribadi.",
          ],
        },
        {
          paragraph: [
            "Cookie Google Analytics baru dipasang setelah Anda menekan \"Terima\" di banner cookie. Tanpa persetujuan Anda, situs tetap berfungsi seperti biasa. Kami juga menggunakan Vercel Web Analytics yang menghitung kunjungan tanpa cookie. Peta Google di bagian ulasan dimuat dari Google, dan Google dapat memasang cookie-nya sendiri di sana.",
          ],
        },
        {
          paragraph: [
            "Cookie milik kami: kaifo_consent menyimpan pilihan Anda di banner cookie selama 6 bulan; NEXT_LOCALE menyimpan bahasa yang Anda pilih selama 1 tahun.",
          ],
        },
        { paragraph: ["Anda dapat mengaturnya kapan saja:"] },
        {
          list: [
            ["Ubah pilihan Anda di banner cookie: tautan \"Pengaturan cookie\" di bagian bawah setiap halaman."],
            ["Kelola atau nonaktifkan iklan yang dipersonalisasi di akun Google Anda: ", adsSettings],
            ["Nonaktifkan Google Analytics di semua situs: ", gaOptOut],
            ["Blokir atau hapus cookie melalui pengaturan browser Anda."],
          ],
        },
        {
          paragraph: [
            "Untuk mengetahui cara Google menggunakan informasi dari situs yang menggunakan layanannya, kunjungi: ",
            partnerSites,
          ],
        },
      ],
    },
    {
      title: "Berbagi data",
      blocks: [
        {
          paragraph: [
            "Kami tidak menjual data pribadi Anda. Kami membagikannya hanya sejauh diperlukan untuk menjalankan situs dan tur Anda: kepada Google (analitik, peta), Vercel (hosting), pemandu dan pengemudi yang menjalankan tur Anda, serta jika diwajibkan oleh hukum Indonesia.",
          ],
        },
      ],
    },
    {
      title: "WhatsApp dan Instagram",
      blocks: [
        {
          paragraph: [
            "Kami paling sering berkomunikasi dengan tamu melalui WhatsApp. Pesan yang Anda kirimkan kepada kami di sana atau di Instagram juga tunduk pada ketentuan privasi layanan tersebut (Meta Platforms).",
          ],
        },
      ],
    },
    {
      title: "Penyimpanan dan hak Anda",
      blocks: [
        {
          paragraph: [
            "Kami menyimpan percakapan pemesanan selama diperlukan untuk menyelenggarakan tur dan memenuhi ketentuan hukum. Anda dapat meminta kami menunjukkan, memperbaiki, atau menghapus data pribadi Anda, dan menarik persetujuan cookie kapan saja. Tulis ke ",
            email,
            ".",
          ],
        },
      ],
    },
    {
      title: "Perubahan kebijakan",
      blocks: [
        {
          paragraph: [
            "Kami dapat memperbarui kebijakan ini saat situs atau layanan kami berubah. Tanggal versi terbaru tertera di bagian atas halaman ini.",
          ],
        },
      ],
    },
  ],
};

export const privacyPolicy: Record<Locale, PrivacyPolicy> = { en, ru, id };

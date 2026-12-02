import type { Locale, Localized } from "@/lib/i18n";

/**
 * Реестр фотографий сайта.
 *
 * Реальные фото туров лежат в public/tours/<slug>/ (cover.jpg и 01.jpg, 02.jpg…) и подключены через photo();
 * откуда взят каждый кадр — docs/photo-mapping.md. Остальное пока ВРЕМЕННЫЕ стоковые фото Pexels
 * (бесплатная лицензия, атрибуция не обязательна: https://www.pexels.com/license/), их заменяем так же.
 * Новое фото — новый адрес файла: картинки кэшируются на месяц (minimumCacheTTL в next.config.ts).
 */

export interface PhotoSource {
  src: string;
  alt: string;
  /** CSS object-position, если важная часть кадра не в центре */
  position?: string;
}

interface MediaItem {
  src: string;
  alt: Localized;
  position?: string;
  /** Страница оригинала на Pexels */
  source?: string;
}

function stock(id: number, alt: Localized, position?: string): MediaItem {
  return {
    src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2000`,
    source: `https://www.pexels.com/photo/${id}/`,
    alt,
    position,
  };
}

/** Реальное фото из public/: исходник без метаданных, сжатый скриптом подготовки (docs/photo-mapping.md) */
function photo(src: string, alt: Localized, position?: string): MediaItem {
  return { src, alt, position };
}

export const media = {
  hero: stock(15030606, {
    ru: "Деревянная лодка у берега на закате",
    en: "A wooden boat by the shore at sunset",
    id: "Perahu kayu di tepi pantai saat matahari terbenam",
  }),
  "sunset-boats": stock(36340127, {
    ru: "Традиционные лодки на закате у берегов Бали",
    en: "Traditional boats at sunset off the coast of Bali",
    id: "Perahu tradisional saat senja di lepas pantai Bali",
  }),
  "traditional-boat": photo(
    "/tours/traditional-boat/cover.jpg",
    {
      ru: "Гостья в шляпе на носу традиционной лодки смотрит на закат над морем",
      en: "A guest in a sun hat at the bow of a traditional boat, watching the sunset over the sea",
      id: "Tamu bertopi di haluan perahu tradisional menyaksikan matahari terbenam di laut",
    },
  ),
  "boat-dusk": stock(36286076, {
    ru: "Лодки в сумерках на спокойной воде у Бали",
    en: "Boats at dusk on calm water in Bali",
    id: "Perahu saat senja di air yang tenang di Bali",
  }),
  "beat-boat": photo(
    "/tours/beat-boat/cover.jpg",
    {
      ru: "Beat Boat на якоре в бирюзовой воде, вид сверху",
      en: "The Beat Boat at anchor in turquoise water, seen from above",
      id: "Beat Boat berlabuh di air biru toska, dilihat dari atas",
    },
  ),
  "boat-turquoise": stock(8725928, {
    ru: "Лодка в бирюзовом море, вид сверху",
    en: "A boat in a turquoise sea seen from above",
    id: "Perahu di laut tosca dilihat dari atas",
  }),
  fishing: photo(
    "/tours/fishing/cover.jpg",
    {
      ru: "Рыбак держит крупного каранкса на лодке",
      en: "An angler holding a large giant trevally on a fishing boat",
      id: "Pemancing memegang ikan giant trevally besar di atas perahu",
    },
    "center 30%",
  ),
  "fishing-boats": stock(36137289, {
    ru: "Рыбацкие лодки в океане на закате",
    en: "Fishing boats on the ocean at sunset",
    id: "Perahu nelayan di laut saat matahari terbenam",
  }),
  surfing: stock(4445105, {
    ru: "Серферы на волнах у побережья Бали",
    en: "Surfers riding waves off the coast of Bali",
    id: "Peselancar menaiki ombak di lepas pantai Bali",
  }),
  "surf-wave": stock(1654485, {
    ru: "Серфер заходит в трубу волны",
    en: "A surfer about to ride a wave barrel",
    id: "Peselancar bersiap masuk ke dalam ombak",
  }),
  "bukit-cliffs": stock(4534136, {
    ru: "Зелёные скалы Балангана над океаном",
    en: "The green Balangan cliffs above the ocean",
    id: "Tebing hijau Balangan di atas laut",
  }),
  snorkeling: stock(10802752, {
    ru: "Снорклинг в прозрачной морской воде",
    en: "Snorkeling in clear sea water",
    id: "Snorkeling di air laut yang jernih",
  }),
  manta: stock(7759191, {
    ru: "Манта плывёт в солнечных лучах под водой",
    en: "A manta ray swimming through sunlit water",
    id: "Pari manta berenang di air yang disinari matahari",
  }),
  reef: stock(35269346, {
    ru: "Прозрачная вода над коралловым рифом",
    en: "Clear water over a coral reef",
    id: "Air jernih di atas terumbu karang",
  }),
  kelingking: stock(6827322, {
    ru: "Пляж Келингкинг на Нуса-Пенида с высоты",
    en: "Kelingking Beach on Nusa Penida from above",
    id: "Pantai Kelingking di Nusa Penida dari atas",
  }),
  atv: photo(
    "/tours/atv/cover.jpg",
    {
      ru: "Гости на квадроциклах проезжают по грязи в джунглях",
      en: "ATV riders splashing through a muddy jungle track",
      id: "Pengendara ATV menerjang lumpur di jalur hutan",
    },
  ),
  "atv-river": stock(19995834, {
    ru: "Квадроцикл переезжает реку",
    en: "An ATV crossing a river",
    id: "ATV menyeberangi sungai",
  }),
  "ubud-terraces": stock(32855804, {
    ru: "Рисовые террасы Тегалаланг и пальмы",
    en: "Tegallalang rice terraces and palm trees",
    id: "Terasering Tegallalang dan pohon kelapa",
  }),
  enduro: photo(
    "/tours/enduro/cover.jpg",
    {
      ru: "Группа эндуро-райдеров на пляже с чёрным песком",
      en: "A group of enduro riders on a black sand beach",
      id: "Rombongan pengendara enduro di pantai pasir hitam",
    },
  ),
  "enduro-trail": stock(3536269, {
    ru: "Райдер на кроссовом мотоцикле",
    en: "A rider on a dirt bike",
    id: "Pengendara di atas motor trail",
  }),
  "batur-crater": stock(35902963, {
    ru: "Вулкан Батур и кальдера с высоты",
    en: "Mount Batur and its caldera from above",
    id: "Gunung Batur dan kalderanya dari atas",
  }),
  jeep: photo(
    "/tours/jeep/cover.jpg",
    {
      ru: "Гостья сидит на крыше джипа на фоне вулкана Батур",
      en: "A guest sitting on top of a jeep with Mount Batur behind",
      id: "Tamu duduk di atas jeep dengan latar Gunung Batur",
    },
  ),
  "jeep-volcano": stock(36889690, {
    ru: "Джип у дымящегося вулкана",
    en: "A jeep near a steaming volcano",
    id: "Jeep di dekat gunung berapi yang berasap",
  }),
  "batur-sunrise": stock(3254728, {
    ru: "Рассвет над вулканом Батур",
    en: "Sunrise over Mount Batur",
    id: "Matahari terbit di atas Gunung Batur",
  }),
  "jet-ski": photo(
    "/tours/jet-ski/cover.jpg",
    {
      ru: "Двое на гидроцикле в облаке брызг",
      en: "Two riders on a jet ski throwing up spray",
      id: "Dua pengendara jet ski di tengah cipratan air",
    },
  ),
  "jet-ski-aerial": stock(29850158, {
    ru: "Гидроцикл на бирюзовой воде, вид сверху",
    en: "A jet ski on turquoise water seen from above",
    id: "Jet ski di air tosca dilihat dari atas",
  }),
  uluwatu: stock(18609121, {
    ru: "Храм Улувату на скале над океаном",
    en: "Uluwatu Temple on a cliff above the ocean",
    id: "Pura Uluwatu di tebing di atas laut",
  }),
  harley: photo(
    "/tours/harley/cover.jpg",
    {
      ru: "Гости и гиды с мотоциклами Harley-Davidson перед поездкой",
      en: "Riders and guides with Harley-Davidson motorcycles before a tour",
      id: "Tamu dan pemandu bersama motor Harley-Davidson sebelum tur",
    },
  ),
  "coastal-ride": stock(6015798, {
    ru: "Мотоцикл на извилистой дороге среди зелени Бали",
    en: "A motorcycle on a winding road through Bali's greenery",
    id: "Motor di jalan berkelok di antara hijaunya Bali",
  }),
  "riders-sunset": stock(18755364, {
    ru: "Силуэты мотоциклистов на фоне закатного неба Бали",
    en: "Motorcyclists silhouetted against the sunset sky in Bali",
    id: "Siluet pengendara motor di langit senja Bali",
  }),
  "ubud-craft": stock(32064709, {
    ru: "Балийский резчик по дереву за работой",
    en: "A Balinese wood carver at work",
    id: "Pengukir kayu Bali sedang bekerja",
  }),
  "ubud-gate": stock(33330756, {
    ru: "Резные ворота храма в Убуде",
    en: "A carved temple gateway in Ubud",
    id: "Gerbang pura berukir di Ubud",
  }),
  "agung-sunrise": stock(35753266, {
    ru: "Вулкан Агунг над облаками на рассвете",
    en: "Mount Agung above the clouds at sunrise",
    id: "Gunung Agung di atas awan saat matahari terbit",
  }),
  "agung-clouds": stock(30948081, {
    ru: "Вулкан Агунг и пальмы на рассвете",
    en: "Mount Agung and palm trees at sunrise",
    id: "Gunung Agung dan pohon kelapa saat matahari terbit",
  }),
  "agung-gates": stock(7565600, {
    ru: "Храмовые ворота с видом на вулкан Агунг",
    en: "Temple gates with Mount Agung in the distance",
    id: "Gerbang pura dengan Gunung Agung di kejauhan",
  }),
  purification: stock(17020467, {
    ru: "Ритуал очищения водой у храмовых источников",
    en: "A water purification ritual at temple spouts",
    id: "Ritual penyucian diri di pancuran pura",
  }),
  "water-temple": stock(35094737, {
    ru: "Храм отражается в воде священного источника",
    en: "A temple reflected in a sacred spring",
    id: "Pura yang terpantul di mata air suci",
  }),
  lempuyang: stock(28154007, {
    ru: "Врата Рая в храме Лемпуянг",
    en: "The Gates of Heaven at Lempuyang Temple",
    id: "Gerbang Surga di Pura Lempuyang",
  }),
  "tirta-gangga": stock(35144895, {
    ru: "Водный дворец Тирта Ганга с высоты",
    en: "Tirta Gangga water palace from above",
    id: "Taman air Tirta Gangga dari atas",
  }),
  gwk: stock(13334228, {
    ru: "Статуя Гаруда Вишну Кенчана",
    en: "The Garuda Wisnu Kencana statue",
    id: "Patung Garuda Wisnu Kencana",
  }),
  dolphins: stock(12661194, {
    ru: "Дельфины в открытом море, вид сверху",
    en: "Dolphins in the open sea seen from above",
    id: "Lumba-lumba di laut lepas dilihat dari atas",
  }),
  waterfall: stock(19137317, {
    ru: "Водопад Секумпул в джунглях Бали",
    en: "Sekumpul waterfall in the Bali jungle",
    id: "Air terjun Sekumpul di hutan Bali",
  }),
  "waterfall-twin": stock(29781197, {
    ru: "Водопады в тропических джунглях Бали",
    en: "Waterfalls in Bali's tropical jungle",
    id: "Air terjun di hutan tropis Bali",
  }),
  story: stock(20880764, {
    ru: "Путешественники встречают рассвет у вулкана Батур",
    en: "Travelers watching the sunrise over Mount Batur",
    id: "Wisatawan menyaksikan matahari terbit di Gunung Batur",
  }),
  // Реальные фото туров (public/tours/<slug>/), docs/photo-mapping.md
  buggy: photo(
    "/tours/buggy/cover.jpg",
    {
      ru: "Двое в багги проезжают по грязи в джунглях",
      en: "Two people in a buggy splashing through jungle mud",
      id: "Dua orang di buggy menerjang lumpur di hutan",
    },
  ),
  "traditional-boat-01": photo(
    "/tours/traditional-boat/01.jpg",
    {
      ru: "Гости на традиционной лодке плывут навстречу закату",
      en: "Guests on a traditional boat heading towards the setting sun",
      id: "Tamu di perahu tradisional menuju matahari terbenam",
    },
  ),
  "traditional-boat-02": photo(
    "/tours/traditional-boat/02.jpg",
    {
      ru: "Гости фотографируют закат с традиционной лодки",
      en: "Guests photographing the sunset from a traditional boat",
      id: "Tamu memotret matahari terbenam dari perahu tradisional",
    },
  ),
  "traditional-boat-03": photo(
    "/tours/traditional-boat/03.jpg",
    {
      ru: "Две гостьи на традиционной лодке, впереди вечернее солнце",
      en: "Two guests on a traditional boat with the evening sun ahead",
      id: "Dua tamu di perahu tradisional dengan matahari sore di depan",
    },
  ),
  "beat-boat-01": photo(
    "/tours/beat-boat/01.jpg",
    {
      ru: "Beat Boat сверху над бирюзовым рифом",
      en: "The Beat Boat from directly above, over a turquoise reef",
      id: "Beat Boat dari atas, di atas terumbu biru toska",
    },
  ),
  "beat-boat-02": photo(
    "/tours/beat-boat/02.jpg",
    {
      ru: "Палуба Beat Boat с диванами и логотипом лодки",
      en: "The deck of the Beat Boat with lounge seats and the boat's logo",
      id: "Dek Beat Boat dengan kursi santai dan logo kapal",
    },
  ),
  "beat-boat-03": photo(
    "/tours/beat-boat/03.jpg",
    {
      ru: "Гости на палубе Beat Boat на закате",
      en: "Guests on the deck of the Beat Boat at sunset",
      id: "Tamu di dek Beat Boat saat matahari terbenam",
    },
  ),
  "beat-boat-04": photo(
    "/tours/beat-boat/04.jpg",
    {
      ru: "Вечеринка на борту Beat Boat",
      en: "A party crowd on the Beat Boat",
      id: "Pesta di atas Beat Boat",
    },
  ),
  "beat-boat-05": photo(
    "/tours/beat-boat/05.jpg",
    {
      ru: "Гости позируют на палубе, за ними пульт диджея",
      en: "Guests posing on the deck with the DJ booth behind them",
      id: "Tamu berpose di dek dengan meja DJ di belakang",
    },
  ),
  "beat-boat-06": photo(
    "/tours/beat-boat/06.jpg",
    {
      ru: "Гостья фотографирует закат с носа лодки",
      en: "A guest photographing the sunset from the bow",
      id: "Tamu memotret matahari terbenam dari haluan",
    },
  ),
  "fishing-01": photo(
    "/tours/fishing/01.jpg",
    {
      ru: "Гостья держит длинную барракуду на лодке",
      en: "A guest holding a long barracuda on a fishing boat",
      id: "Tamu memegang ikan barakuda panjang di perahu",
    },
  ),
  "fishing-02": photo(
    "/tours/fishing/02.jpg",
    {
      ru: "Компания с уловом на палубе рыболовной лодки",
      en: "A group with their catch on the deck of a fishing boat",
      id: "Rombongan dengan hasil tangkapan di dek perahu pancing",
    },
  ),
  "fishing-03": photo(
    "/tours/fishing/03.jpg",
    {
      ru: "Две гостьи держат тунца на традиционной лодке",
      en: "Two guests holding a tuna on a traditional boat",
      id: "Dua tamu memegang ikan tuna di perahu tradisional",
    },
  ),
  "fishing-04": photo(
    "/tours/fishing/04.jpg",
    {
      ru: "Рыбак с желтопёрым каранксом в море",
      en: "An angler with a yellow-finned trevally at sea",
      id: "Pemancing dengan ikan kuwe sirip kuning di laut",
    },
  ),
  "fishing-05": photo(
    "/tours/fishing/05.jpg",
    {
      ru: "Гид держит крупную рыбу на традиционной лодке",
      en: "A guide holding a large fish on a traditional boat",
      id: "Pemandu memegang ikan besar di perahu tradisional",
    },
  ),
  "fishing-06": photo(
    "/tours/fishing/06.jpg",
    {
      ru: "Трое рыбаков с уловом на лодке",
      en: "Three anglers with their catch on a boat",
      id: "Tiga pemancing dengan hasil tangkapan di perahu",
    },
  ),
  "snorkeling-01": photo(
    "/tours/snorkeling/01.jpg",
    {
      ru: "Снорклеры над коралловым рифом с подводной статуей",
      en: "Snorkelers above a coral reef with an underwater statue",
      id: "Penyelam snorkel di atas terumbu karang dengan patung bawah laut",
    },
  ),
  "snorkeling-02": photo(
    "/tours/snorkeling/02.jpg",
    {
      ru: "Снорклер плывёт рядом с мантой",
      en: "A snorkeler swimming next to a manta ray",
      id: "Penyelam snorkel berenang di samping pari manta",
    },
  ),
  "snorkeling-03": photo(
    "/tours/snorkeling/03.jpg",
    {
      ru: "Манта проплывает над пловцом в прозрачной воде",
      en: "A manta ray gliding above a swimmer in clear blue water",
      id: "Pari manta meluncur di atas perenang di air biru yang jernih",
    },
  ),
  "atv-01": photo(
    "/tours/atv/01.jpg",
    {
      ru: "Квадроцикл в узком каньоне с ручьём",
      en: "An ATV in a narrow jungle canyon with a stream",
      id: "ATV di ngarai hutan yang sempit dengan aliran sungai",
    },
  ),
  "atv-02": photo(
    "/tours/atv/02.jpg",
    {
      ru: "Гости на квадроциклах на дороге среди рисовых полей и пальм",
      en: "Riders on ATVs on a road between rice fields and palms",
      id: "Pengendara ATV di jalan di antara sawah dan pohon kelapa",
    },
  ),
  "atv-03": photo(
    "/tours/atv/03.jpg",
    {
      ru: "Колонна квадроциклов на тропе через поля под голубым небом",
      en: "A line of ATVs on a trail through the fields under a blue sky",
      id: "Barisan ATV di jalur melintasi sawah di bawah langit biru",
    },
  ),
  "atv-04": photo(
    "/tours/atv/04.jpg",
    {
      ru: "Гостья со шлемом у водопада рядом с красным квадроциклом",
      en: "A rider holding her helmet by a waterfall next to a red ATV",
      id: "Pengendara memegang helm di dekat air terjun di samping ATV merah",
    },
  ),
  "atv-05": photo(
    "/tours/atv/05.jpg",
    {
      ru: "Семья на квадроцикле в каменном тоннеле",
      en: "A family on an ATV in a carved stone tunnel",
      id: "Keluarga di atas ATV di dalam terowongan batu",
    },
  ),
  "atv-06": photo(
    "/tours/atv/06.jpg",
    {
      ru: "Гости на квадроциклах в освещённом проходе пещеры",
      en: "Riders on ATVs in a lit cave passage",
      id: "Pengendara ATV di lorong gua yang diterangi lampu",
    },
  ),
  "enduro-01": photo(
    "/tours/enduro/01.jpg",
    {
      ru: "Райдер на оранжевом эндуро поднимает переднее колесо на пляже",
      en: "A rider doing a wheelie on an orange dirt bike on the beach",
      id: "Pengendara melakukan wheelie dengan motor trail oranye di pantai",
    },
  ),
  "enduro-02": photo(
    "/tours/enduro/02.jpg",
    {
      ru: "Эндуро-райдер на узкой лесной тропе",
      en: "An enduro rider on a narrow forest trail",
      id: "Pengendara enduro di jalur hutan yang sempit",
    },
  ),
  "enduro-03": photo(
    "/tours/enduro/03.jpg",
    {
      ru: "Двое райдеров на склоне из вулканического песка",
      en: "Two riders on a slope of volcanic sand",
      id: "Dua pengendara di lereng pasir vulkanik",
    },
  ),
  "enduro-04": photo(
    "/tours/enduro/04.jpg",
    {
      ru: "Двое райдеров с мотоциклами на пляже с чёрным песком вечером",
      en: "Two riders with their bikes on a black sand beach in the evening",
      id: "Dua pengendara dengan motornya di pantai pasir hitam pada sore hari",
    },
  ),
  "enduro-05": photo(
    "/tours/enduro/05.jpg",
    {
      ru: "Райдер на красном мотоцикле у реки в джунглях",
      en: "A rider on a red dirt bike by a jungle river",
      id: "Pengendara motor trail merah di tepi sungai di hutan",
    },
  ),
  "enduro-06": photo(
    "/tours/enduro/06.jpg",
    {
      ru: "Райдер в прыжке на эндуро в лесу",
      en: "A rider jumping a dirt bike in a forest",
      id: "Pengendara melompat dengan motor trail di hutan",
    },
  ),
  "enduro-07": photo(
    "/tours/enduro/07.jpg",
    {
      ru: "Райдер у забрызганного грязью оранжевого мотоцикла в джунглях",
      en: "A rider standing by a muddy orange dirt bike in the jungle",
      id: "Pengendara berdiri di samping motor trail oranye berlumpur di hutan",
    },
  ),
  "enduro-08": photo(
    "/tours/enduro/08.jpg",
    {
      ru: "Райдер на белом мотоцикле на грунтовой трассе",
      en: "A rider on a white dirt bike on a dirt track",
      id: "Pengendara motor trail putih di lintasan tanah",
    },
  ),
  "jeep-01": photo(
    "/tours/jeep/01.jpg",
    {
      ru: "Гостья раскинула руки на жёлтом джипе перед вулканом",
      en: "A guest raising her arms on a yellow jeep in front of the volcano",
      id: "Tamu merentangkan tangan di atas jeep kuning di depan gunung berapi",
    },
  ),
  "jeep-02": photo(
    "/tours/jeep/02.jpg",
    {
      ru: "Гостья на голубом джипе на рассвете над облаками",
      en: "A guest sitting on a blue jeep at sunrise above the clouds",
      id: "Tamu duduk di jeep biru saat matahari terbit di atas awan",
    },
  ),
  "jeep-03": photo(
    "/tours/jeep/03.jpg",
    {
      ru: "Пара на джипе на рассвете смотрит на вулкан",
      en: "A couple on a jeep at sunrise, looking at the volcano",
      id: "Pasangan di atas jeep saat matahari terbit memandang gunung berapi",
    },
  ),
  "jeep-04": photo(
    "/tours/jeep/04.jpg",
    {
      ru: "Пара у зелёного джипа на рассвете",
      en: "A couple by a green jeep at sunrise",
      id: "Pasangan di samping jeep hijau saat matahari terbit",
    },
  ),
  "jeep-05": photo(
    "/tours/jeep/05.jpg",
    {
      ru: "Двое гостей стоят на джипе на лавовом поле под Батуром",
      en: "Two guests standing on a jeep on the lava field below Mount Batur",
      id: "Dua tamu berdiri di atas jeep di padang lava di bawah Gunung Batur",
    },
  ),
  "jeep-06": photo(
    "/tours/jeep/06.jpg",
    {
      ru: "Гостья у красного джипа 4x4 на чёрной лаве",
      en: "A guest leaning on a red 4x4 jeep on black lava",
      id: "Tamu bersandar di jeep 4x4 merah di atas lava hitam",
    },
  ),
  "jeep-07": photo(
    "/tours/jeep/07.jpg",
    {
      ru: "Компания гостей с джипом на лавовом поле",
      en: "A group of guests with a jeep on the lava field",
      id: "Rombongan tamu bersama jeep di padang lava",
    },
  ),
  "jeep-batur-safari": photo(
    "/tours/jeep/batur-safari.jpg",
    {
      ru: "Гостья на крыше джипа на рассвете",
      en: "A guest on the roof of a jeep at sunrise",
      id: "Tamu di atap jeep saat matahari terbit",
    },
  ),
  "jet-ski-01": photo(
    "/tours/jet-ski/01.jpg",
    {
      ru: "Гидроциклы у морского грота под скалами",
      en: "Jet skis by a sea cave under limestone cliffs",
      id: "Jet ski di dekat gua laut di bawah tebing kapur",
    },
  ),
  "jet-ski-02": photo(
    "/tours/jet-ski/02.jpg",
    {
      ru: "Гидроцикл в прыжке на волне у зелёных холмов",
      en: "A jet ski jumping a wave near green hills",
      id: "Jet ski melompati ombak di dekat bukit hijau",
    },
  ),
  "jet-ski-03": photo(
    "/tours/jet-ski/03.jpg",
    {
      ru: "Группа на гидроциклах перед стартом",
      en: "A group of riders on jet skis ready to start",
      id: "Rombongan pengendara jet ski siap berangkat",
    },
  ),
  "jet-ski-04": photo(
    "/tours/jet-ski/04.jpg",
    {
      ru: "Гидроциклы на воде у волнореза аэропорта",
      en: "Jet skis on the water by the airport breakwater",
      id: "Jet ski di air dekat pemecah ombak bandara",
    },
  ),
  "jet-ski-05": photo(
    "/tours/jet-ski/05.jpg",
    {
      ru: "Гостья стоит на гидроцикле на закате",
      en: "A rider standing on a jet ski at sunset",
      id: "Pengendara berdiri di atas jet ski saat matahari terbenam",
    },
  ),
  "harley-01": photo(
    "/tours/harley/01.jpg",
    {
      ru: "Ряд мотоциклов Harley-Davidson в саду",
      en: "A row of Harley-Davidson motorcycles parked in a garden",
      id: "Deretan motor Harley-Davidson terparkir di taman",
    },
  ),
  "harley-02": photo(
    "/tours/harley/02.jpg",
    {
      ru: "Гости позируют рядом с мотоциклами Harley-Davidson",
      en: "Guests posing next to Harley-Davidson motorcycles",
      id: "Tamu berpose di samping motor Harley-Davidson",
    },
  ),
  "buggy-01": photo(
    "/tours/buggy/01.jpg",
    {
      ru: "Двое в оранжевом багги у рисовых полей",
      en: "Two riders in an orange buggy by the rice fields",
      id: "Dua pengendara di buggy oranye di dekat sawah",
    },
  ),
  "buggy-02": photo(
    "/tours/buggy/02.jpg",
    {
      ru: "Двое в багги проезжают через мутный ручей",
      en: "Two riders in a buggy driving through a muddy stream",
      id: "Dua pengendara buggy melintasi sungai berlumpur",
    },
  ),
  "buggy-03": photo(
    "/tours/buggy/03.jpg",
    {
      ru: "Багги спускается по грязной тропе в джунглях",
      en: "A buggy coming down a muddy jungle track",
      id: "Buggy menuruni jalur hutan berlumpur",
    },
  ),
  "buggy-04": photo(
    "/tours/buggy/04.jpg",
    {
      ru: "Багги в прыжке на грязной лесной трассе",
      en: "A buggy jumping on a muddy forest track",
      id: "Buggy melompat di jalur hutan berlumpur",
    },
  ),
  "buggy-05": photo(
    "/tours/buggy/05.jpg",
    {
      ru: "Двухместный багги в ручье в джунглях",
      en: "A two-seat buggy in a jungle stream",
      id: "Buggy dua kursi di sungai kecil di hutan",
    },
  ),
  "buggy-06": photo(
    "/tours/buggy/06.jpg",
    {
      ru: "Гость в красном багги на зелёном рисовом поле",
      en: "A rider in a red buggy in a green rice field",
      id: "Pengendara buggy merah di sawah hijau",
    },
  ),
  "buggy-07": photo(
    "/tours/buggy/07.jpg",
    {
      ru: "Багги у водопада и каменной скульптуры дракона",
      en: "A buggy next to a waterfall and a stone dragon sculpture",
      id: "Buggy di dekat air terjun dan patung naga dari batu",
    },
  ),
  "buggy-08": photo(
    "/tours/buggy/08.jpg",
    {
      ru: "Багги с включёнными фарами в реке в джунглях",
      en: "A buggy with its headlights on in a jungle river",
      id: "Buggy dengan lampu menyala di sungai di hutan",
    },
  ),
} satisfies Record<string, MediaItem>;

export type MediaKey = keyof typeof media;

export function resolveMedia(key: MediaKey, locale: Locale): PhotoSource {
  const item: MediaItem = media[key];
  return { src: item.src, alt: item.alt[locale], position: item.position };
}

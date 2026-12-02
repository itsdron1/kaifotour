# Фото туров с Google Диска

Источник: папка заказчика на Google Диске, скачана 2 декабря 2026 в `_photos-source/` (в git не попадает: там исходники с метаданными, включая GPS).
Скачано 217 файлов в 17 папках; один файл (`Fishing/WhatsApp Image 2026-11-27 at 11.50.33 (2).jpeg`) Google Диск не отдал.

Подготовка — скрипт вне репозитория: поворот по EXIF, все метаданные удалены, sRGB, JPEG progressive, качество 80 (до 70, если файл больше 400 КБ),
обложка — длинная сторона до 2400px, галерея — до 1800px, без увеличения. Результат — `public/tours/<slug>/`, подключение — `data/media.ts` (функция `photo`).

- **№** — номер фото в папке по алфавиту, без видео.
- **Роль:** `cover` — обложка тура везде, где он показан; `gallery` — галерея на странице тура; `запас` — годится, но не поставлено; `reject` — не берём; `unsorted` — не понятно, к какому туру, или тура нет на сайте.
- **Лица:** все фото с людьми — гости и гиды на турах. Перед публикацией нужно согласие тех, чьи лица видны крупно, особенно детей (они отмечены).

| Файл | № | Формат | Тур | Роль | Что на фото | Примечание |
|---|---|---|---|---|---|---|
| ATV/kuber-atv-1.jpg | 1 | jpeg, 1200x1000, 397 КБ | atv | gallery → `tours/atv/01.jpg` | квадроцикл в каньоне с ручьём | лица гостей |
| ATV/kuber-atv-2.jpg | 2 | jpeg, 1200x1000, 283 КБ | atv | gallery → `tours/atv/06.jpg` | гости на квадроциклах в пещере | ребёнок крупно |
| ATV/kuber-atv-3.jpg | 3 | jpeg, 1200x1000, 288 КБ | atv | gallery → `tours/atv/02.jpg` | квадроциклы на дороге среди полей | лица гостей |
| ATV/kuber-atv-5.jpg | 4 | jpeg, 1200x1000, 212 КБ | atv | gallery → `tours/atv/03.jpg` | колонна квадроциклов на тропе |  |
| ATV/kuber-atv-6.jpg | 5 | jpeg, 1200x1000, 348 КБ | atv | запас | гости в ручье, подросток | подросток крупно |
| ATV/kuber-atv-7.jpg | 6 | jpeg, 1200x1000, 344 КБ | atv | cover → `tours/atv/cover.jpg` | квадроциклы в грязи, брызги |  |
| ATV/kuber-atv-8.jpg | 7 | jpeg, 1200x1000, 371 КБ | atv | gallery → `tours/atv/04.jpg` | гостья со шлемом у водопада | лицо гостьи |
| ATV/kuber-atv-9.jpg | 8 | jpeg, 1200x1000, 349 КБ | atv | gallery → `tours/atv/05.jpg` | семья на квадроцикле в тоннеле | ребёнок крупно |
| Beat boat/WhatsApp Image 2026-04-06 at 14.14.13 (1).jpeg | 1 | jpeg, 1600x1017, 257 КБ | beat-boat | gallery → `tours/beat-boat/01.jpg` | лодка сверху над рифом |  |
| Beat boat/WhatsApp Image 2026-04-06 at 14.14.13 (2).jpeg | 2 | jpeg, 1600x1067, 188 КБ | beat-boat | gallery → `tours/beat-boat/02.jpg` | палуба с логотипом Beat Boat |  |
| Beat boat/WhatsApp Image 2026-04-06 at 14.14.13.jpeg | 3 | jpeg, 1600x1067, 246 КБ | beat-boat | cover → `tours/beat-boat/cover.jpg` | лодка на якоре, вид с дрона |  |
| Beat boat/WhatsApp Image 2026-04-06 at 14.14.14 (1).jpeg | 4 | jpeg, 1600x1066, 293 КБ | beat-boat | reject | палуба с рекламой Grey Goose | реклама алкоголя |
| Beat boat/WhatsApp Image 2026-04-06 at 14.14.14.jpeg | 5 | jpeg, 1051x1600, 194 КБ | beat-boat | reject | лестница на верхнюю палубу, Grey Goose | реклама алкоголя |
| Beat boat/WhatsApp Image 2026-04-06 at 14.14.15.jpeg | 6 | jpeg, 1600x1067, 149 КБ | beat-boat | reject | бар с Grey Goose | реклама алкоголя |
| Beat boat/WhatsApp Video 2026-11-27 at 12.23.28 (1).mp4 |  | video, —, 5565 КБ | beat-boat | видео, не используем |  |  |
| Beat boat/WhatsApp Video 2026-11-27 at 12.23.28.mp4 |  | video, —, 7287 КБ | beat-boat | видео, не используем |  |  |
| Beat boat/WhatsApp Video 2026-11-27 at 12.23.29.mp4 |  | video, —, 9431 КБ | beat-boat | видео, не используем |  |  |
| Beat boat/unnamed (1).webp | 7 | webp, 1360x907, 180 КБ | beat-boat | reject | лодка на якоре | дубль №3 |
| Beat boat/unnamed (2).webp | 8 | webp, 765x1020, 93 КБ | beat-boat | gallery → `tours/beat-boat/05.jpg` | гости позируют на палубе, диджей | лица гостей крупно |
| Beat boat/unnamed (3).webp | 9 | webp, 1360x1020, 72 КБ | beat-boat | gallery → `tours/beat-boat/06.jpg` | гостья снимает закат с носа | лицо не видно |
| Beat boat/unnamed (4).webp | 10 | webp, 1360x1020, 177 КБ | beat-boat | gallery → `tours/beat-boat/03.jpg` | гости на палубе на закате | лица гостей |
| Beat boat/unnamed (5).webp | 11 | webp, 1360x889, 144 КБ | beat-boat | запас | гости у столика на палубе | лица гостей |
| Beat boat/unnamed (6).webp | 12 | webp, 765x1020, 89 КБ | beat-boat | запас | гости на палубе у причала |  |
| Beat boat/unnamed.webp | 13 | webp, 1360x905, 1765 КБ | beat-boat | gallery → `tours/beat-boat/04.jpg` | толпа на вечеринке | много лиц крупно |
| Buggy dirt car/1756270018-product_image-27-08-2025-Uz5gjnvCKfH0i1E8.jpg | 1 | webp, 1440x1142, 400 КБ | buggy | cover → `tours/buggy/cover.jpg` | двое в багги в грязи | лица гостей |
| Buggy dirt car/1756270019-product_image-27-08-2025-AlGzpjW2yPwBvuZL.jpg | 2 | webp, 1440x1142, 477 КБ | buggy | gallery → `tours/buggy/03.jpg` | багги на тропе в джунглях |  |
| Buggy dirt car/1756271919-27-08-2025-iahQH80TNZV96KrlkmGjCRWP1JUpIyEq.jpg | 3 | webp, 1620x1050, 176 КБ | buggy | reject | коллаж: багги, рафтинг, массаж | коллаж с другими турами |
| Buggy dirt car/1756272824-27-08-2025-geHQ3RfBioxSmD9d1qJ5aIzTKjv0bnP8.jpg | 4 | webp, 1620x1050, 192 КБ | buggy | reject | коллаж: багги, рафтинг, слоны | коллаж, есть ребёнок |
| Buggy dirt car/1756273497-27-08-2025-A59Ou7vSaYwPqWb83UNsHod2Txecj6Lz.jpg | 5 | webp, 1620x1050, 144 КБ | buggy | reject | коллаж: багги, рафтинг, кафе | коллаж |
| Buggy dirt car/1756273597-product_image-27-08-2025-7DxzebZFBXcHIQqp.jpg | 6 | jpeg, 1620x1050, 196 КБ | buggy | reject | женщина пьёт кофе | не багги |
| Buggy dirt car/1756273750-27-08-2025-I1kFcpHPaEq59ANSZbiov047sUwduzB8 (1).jpg | 7 | webp, 1620x1050, 217 КБ | buggy | reject | коллаж: багги, рафтинг, бассейн | коллаж |
| Buggy dirt car/1756273750-27-08-2025-I1kFcpHPaEq59ANSZbiov047sUwduzB8.jpg | 8 | webp, 1620x1050, 217 КБ | buggy | reject | коллаж | дубль №7 |
| Buggy dirt car/1756273757-product_image-27-08-2025-Y8PG13wCq05lQWr4.jpg | 9 | webp, 1620x1050, 174 КБ | buggy | reject | рафтинг | не багги |
| Buggy dirt car/1756273806-product_image-27-08-2025-w7Dm4SlIUiHXV5tk.jpg | 10 | jpeg, 1620x1050, 130 КБ | buggy | reject | девочка и зебра | не багги, ребёнок |
| Buggy dirt car/1756273943-27-08-2025-IjapyR6WgZQX8urdeU04TF1ESGVxMCYc.jpg | 11 | webp, 1620x1050, 161 КБ | buggy | reject | коллаж: багги, рафтинг, бассейн | коллаж |
| Buggy dirt car/1756274309-product_image-27-08-2025-Eg40dba5QBv2XoLG.jpg | 12 | webp, 1620x1050, 172 КБ | buggy | reject | слон в воде | не багги |
| Buggy dirt car/1756274309-product_image-27-08-2025-u8Iyg97wWihM3YUo.jpg | 13 | webp, 1620x1050, 187 КБ | buggy | reject | слоны и люди | не багги |
| Buggy dirt car/1756274344-product_image-27-08-2025-qMnNewKBH1XODTgQ.jpg | 14 | jpeg, 1440x1142, 375 КБ | buggy | gallery → `tours/buggy/04.jpg` | багги в прыжке |  |
| Buggy dirt car/1756275070-27-08-2025-LWT7wqaevpRtlrJs9B5gZHkmV41NKPyD.jpg | 15 | webp, 1620x1050, 111 КБ | buggy | reject | коллаж: багги и ребёнок в кафе | коллаж, ребёнок |
| Buggy dirt car/1756275078-product_image-27-08-2025-BmXLPV0ak73EArh5.jpg | 16 | webp, 1638x2048, 277 КБ | buggy | gallery → `tours/buggy/08.jpg` | багги с фарами в реке |  |
| Buggy dirt car/1756275079-product_image-27-08-2025-3ZGKpQJ7gLPxRW1D.jpg | 17 | webp, 1080x1350, 298 КБ | buggy | gallery → `tours/buggy/05.jpg` | двухместный багги в ручье | лица мелко |
| Buggy dirt car/1780028971-29-05-2026-Dbu1eOcVR70pYzZHnaolNLSkXqUh8IJf.jpg | 18 | webp, 1600x974, 151 КБ | buggy | gallery → `tours/buggy/06.jpg` | гость в красном багги на рисовом поле | лицо гостя |
| Buggy dirt car/1780028989-product_image-29-05-2026-TMSEGhuaKC9r2b8w.jpg | 19 | webp, 1600x994, 199 КБ | buggy | gallery → `tours/buggy/07.jpg` | багги у водопада и дракона |  |
| Buggy dirt car/1780028990-product_image-29-05-2026-JNk1te2QaZp7hjdz.jpg | 20 | webp, 1600x994, 200 КБ | buggy | gallery → `tours/buggy/01.jpg` | двое в оранжевом багги | лица гостей крупно |
| Buggy dirt car/IMG_0487-min.jpg | 21 | webp, 1600x993, 221 КБ | buggy | gallery → `tours/buggy/02.jpg` | двое в багги в ручье | лица гостей крупно |
| Enduro tours/Kintamani-Forest-Extreme-Uphill.jpg | 1 | jpeg, 1000x725, 192 КБ | enduro | gallery → `tours/enduro/02.jpg` | эндуро на лесной тропе | лицо под шлемом |
| Enduro tours/WhatsApp Image 2026-11-27 at 11.58.09.jpeg | 2 | jpeg, 960x1280, 191 КБ | enduro | gallery → `tours/enduro/03.jpg` | двое на склоне из вулканического песка |  |
| Enduro tours/WhatsApp Image 2026-11-27 at 11.58.11.jpeg | 3 | jpeg, 1200x1600, 183 КБ | enduro | запас | двое у мотоциклов на пляже |  |
| Enduro tours/WhatsApp Image 2026-11-27 at 12.15.35.jpeg | 4 | jpeg, 1200x1600, 237 КБ | enduro | запас | двое на пляже |  |
| Enduro tours/WhatsApp Image 2026-11-27 at 12.15.36.jpeg | 5 | jpeg, 1200x1600, 134 КБ | enduro | gallery → `tours/enduro/04.jpg` | двое с мотоциклами на пляже вечером | лица гостей |
| Enduro tours/WhatsApp Image 2026-11-27 at 12.15.37 (1).jpeg | 6 | jpeg, 1200x1600, 426 КБ | enduro | gallery → `tours/enduro/05.jpg` | райдер у реки |  |
| Enduro tours/WhatsApp Image 2026-11-27 at 12.15.37.jpeg | 7 | jpeg, 1200x1600, 242 КБ | enduro | запас | райдер на тропе |  |
| Enduro tours/WhatsApp Video 2026-11-27 at 11.58.09.mp4 |  | video, —, 1674 КБ | enduro | видео, не используем |  |  |
| Enduro tours/WhatsApp Video 2026-11-27 at 11.58.11 (1).mp4 |  | video, —, 7419 КБ | enduro | видео, не используем |  |  |
| Enduro tours/WhatsApp Video 2026-11-27 at 11.58.11.mp4 |  | video, —, 1479 КБ | enduro | видео, не используем |  |  |
| Enduro tours/WhatsApp Video 2026-11-27 at 11.58.13 (1).mp4 |  | video, —, 5911 КБ | enduro | видео, не используем |  |  |
| Enduro tours/WhatsApp Video 2026-11-27 at 11.58.13 (2).mp4 |  | video, —, 6182 КБ | enduro | видео, не используем |  |  |
| Enduro tours/WhatsApp Video 2026-11-27 at 11.58.13.mp4 |  | video, —, 5595 КБ | enduro | видео, не используем |  |  |
| Enduro tours/WhatsApp Video 2026-11-27 at 11.58.14.mp4 |  | video, —, 5111 КБ | enduro | видео, не используем |  |  |
| Enduro tours/WhatsApp Video 2026-11-27 at 12.15.36.mp4 |  | video, —, 6492 КБ | enduro | видео, не используем |  |  |
| Enduro tours/bali-dirt-bike-school.jpg | 8 | jpeg, 1000x725, 122 КБ | enduro | gallery → `tours/enduro/08.jpg` | райдер на белом мотоцикле |  |
| Enduro tours/beach-dirt-bike-tour-bali.webp | 9 | webp, 1000x725, 43 КБ | enduro | gallery → `tours/enduro/01.jpg` | вилли на пляже |  |
| Enduro tours/beach-dirt-bike.jpg | 10 | jpeg, 1000x725, 61 КБ | enduro | cover → `tours/enduro/cover.jpg` | группа на пляже с чёрным песком |  |
| Enduro tours/kintamani-dirt-bike-trails.jpg | 11 | jpeg, 1000x724, 167 КБ | enduro | gallery → `tours/enduro/06.jpg` | прыжок в лесу |  |
| Enduro tours/mount-batur-trekking.jpg | 12 | jpeg, 1000x725, 39 КБ | enduro | запас | райдер на закате | тёмное |
| Enduro tours/sunrise-volcano-dirt-bike-bali.webp | 13 | webp, 1000x725, 32 КБ | — | unsorted | квадроцикл на закате | это ATV, не эндуро; где снято — неизвестно |
| Enduro tours/tabanan-enduro-half-day-tour.webp | 14 | webp, 1000x725, 109 КБ | enduro | gallery → `tours/enduro/07.jpg` | райдер у оранжевого KTM | лицо гостя крупно |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.26.jpeg | 1 | jpeg, 1200x1600, 205 КБ | fishing | запас | гость с рыбой на лодке | лицо гостя |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.30 (1).jpeg | 2 | jpeg, 1013x623, 80 КБ | fishing | запас | гость с рыбой на носу | лицо гостя |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.31 (1).jpeg | 3 | jpeg, 1200x1600, 239 КБ | fishing | gallery → `tours/fishing/02.jpg` | компания с уловом на палубе | лица гостей |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.31 (2).jpeg | 4 | jpeg, 1080x583, 71 КБ | fishing | gallery → `tours/fishing/01.jpg` | гостья с барракудой | лицо гостьи крупно |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.31.jpeg | 5 | jpeg, 1152x544, 86 КБ | fishing | запас | семья с барракудой | подросток крупно |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.32 (1).jpeg | 6 | jpeg, 1200x1600, 235 КБ | fishing | запас | гость с двумя рыбами | лицо закрыто рыбой |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.32 (2).jpeg | 7 | jpeg, 1200x1600, 229 КБ | fishing | gallery → `tours/fishing/06.jpg` | трое с уловом | лица гостей |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.32.jpeg | 8 | jpeg, 1200x1600, 158 КБ | fishing | запас | гость с рыбой | лицо гостя |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.33 (1).jpeg | 9 | jpeg, 719x958, 81 КБ | fishing | запас | гость с двумя рыбами | лицо гостя |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.33.jpeg | 10 | jpeg, 1200x1600, 222 КБ | fishing | запас | гость с групером | лицо не видно |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.34 (1).jpeg | 11 | jpeg, 1200x1600, 279 КБ | fishing | gallery → `tours/fishing/05.jpg` | гид с рыбой на лодке | лицо |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.34 (2).jpeg | 12 | jpeg, 1086x1448, 168 КБ | fishing | gallery → `tours/fishing/03.jpg` | две гостьи с тунцом | лица гостей |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.34.jpeg | 13 | jpeg, 1200x1600, 197 КБ | fishing | gallery → `tours/fishing/04.jpg` | рыбак с каранксом | лицо |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.35 (1).jpeg | 14 | jpeg, 1536x2048, 253 КБ | fishing | cover → `tours/fishing/cover.jpg` | рыбак с крупным каранксом | лицо гостя крупно |
| Fishing/WhatsApp Image 2026-11-27 at 11.50.35.jpeg | 15 | jpeg, 960x1280, 146 КБ | fishing | запас | двое с тунцом | лица гостей |
| Fishing pro/299352131_636378931513620_179085095668798683_n-e1712673519874.jpg | 1 | jpeg, 709x198, 26 КБ | — | unsorted |  | тура на сайте нет |
| Fishing pro/4b0658d9-01c4-440c-b241-7e3fe4e66324.jpg | 2 | jpeg, 1080x1359, 187 КБ | — | unsorted |  | тура на сайте нет |
| Fishing pro/5f4b34d5-2949-4631-8ba6-d423cf388b72.jpg | 3 | jpeg, 1080x610, 96 КБ | — | unsorted |  | тура на сайте нет |
| Fishing pro/951ba0d5-3c49-4ea1-8320-94d4fd795405.jpg | 4 | jpeg, 1078x571, 90 КБ | — | unsorted |  | тура на сайте нет |
| Fishing pro/Records-images.jpg | 5 | jpeg, 1000x1586, 318 КБ | — | unsorted |  | тура на сайте нет |
| Fishing pro/sport-fishing-world-records-1536x1482.png | 6 | png, 1536x1482, 2626 КБ | — | unsorted |  | тура на сайте нет |
| Harley tour/WhatsApp-Image-2024-06-20-at-09.04.51-576x1024.jpeg | 1 | jpeg, 576x1024, 129 КБ | — | unsorted | двое на мотоцикле на дороге | не уверен, что это Harley-Davidson |
| Harley tour/WhatsApp-Image-2024-06-20-at-09.04.52-1-1-576x1024.jpeg | 2 | jpeg, 576x1024, 94 КБ | — | unsorted | мотоциклы на дороге | не уверен, что это Harley-Davidson |
| Harley tour/WhatsApp-Image-2024-06-20-at-09.04.53-1-scaled.jpeg | 3 | jpeg, 1440x2560, 404 КБ | — | unsorted | мотоциклы на дороге | не уверен, что это Harley-Davidson |
| Harley tour/WhatsApp-Image-2025-03-15-at-15.39.01.jpeg | 4 | jpeg, 576x1280, 174 КБ | harley | запас | гость за рулём Harley | маленькое, 576px |
| Harley tour/WhatsApp-Image-2025-03-22-at-09.13.03.jpeg | 5 | jpeg, 1600x1200, 496 КБ | harley | cover → `tours/harley/cover.jpg` | гости и гиды с Harley перед поездкой | лица гостей |
| Harley tour/WhatsApp-Image-2025-04-16-at-13.45.51.jpeg | 6 | jpeg, 1280x576, 194 КБ | harley | gallery → `tours/harley/02.jpg` | гости у мотоциклов | лица гостей крупно |
| Harley tour/WhatsApp-Image-2025-04-29-at-20.19.20.jpeg | 7 | jpeg, 1600x1200, 593 КБ | harley | gallery → `tours/harley/01.jpg` | ряд мотоциклов Harley в саду |  |
| Harley tour/images.jpg | 8 | jpeg, 480x640, 78 КБ | — | unsorted | трое у мотоциклов у храма | похоже на Royal Enfield, не Harley |
| Helicopter tours/68346496835292aa374f094a_IMG_20230105_105840-min.avif |  | video, —, 34 КБ | — | видео, не используем |  |  |
| Helicopter tours/68346498065a3117838cc3af_DSC00018 (1)-min-p-1600.avif |  | video, —, 145 КБ | — | видео, не используем |  |  |
| Helicopter tours/684ab64220b9bcbe843afd13_South Bali Helicopter Tour-p-1600.avif |  | video, —, 30 КБ | — | видео, не используем |  |  |
| Helicopter tours/684b857f8a9168092ae722a6_Uluwatu Helicopter Tour.avif |  | video, —, 42 КБ | — | видео, не используем |  |  |
| Helicopter tours/6864a3a3393a5e391de4bbf1_ND Heliport - Above the Islands of Gods.avif |  | video, —, 28 КБ | — | видео, не используем |  |  |
| Helicopter tours/6864a4b72816f70e1d70b550_ND Heliport - Canggu & Uluwatu_ A Tale of Two Coastlines.avif |  | video, —, 35 КБ | — | видео, не используем |  |  |
| Helicopter tours/6865e17ec500cefa5adb09f1_ND Heliport - Four Islands Best Heli Tour.avif |  | video, —, 29 КБ | — | видео, не используем |  |  |
| Helicopter tours/686c875aa2f9e4c0c4d440b0_Helicopter-Thrill-Ride.avif |  | video, —, 119 КБ | — | видео, не используем |  |  |
| Helicopter tours/686c875afc181d20f197e3d1_Four-Islands-Perfect-Nusa-Penida-Helicopter-Tour.avif |  | video, —, 295 КБ | — | видео, не используем |  |  |
| Helicopter tours/686c875c1175b81db0ab2366_Helicopter-Tour-Book-14.avif |  | video, —, 170 КБ | — | видео, не используем |  |  |
| Helicopter tours/686c875c14dd244075fe6afa_South-Bali-Helicopter-Tour-1.avif |  | video, —, 57 КБ | — | видео, не используем |  |  |
| Helicopter tours/686c875cc11c186f072e9142_south-bali-helicopter-tour.avif |  | video, —, 75 КБ | — | видео, не используем |  |  |
| Helicopter tours/686c875cc11c186f072e9145_Helicopter-Tour-Book-22.avif |  | video, —, 121 КБ | — | видео, не используем |  |  |
| Helicopter tours/686c875cfb6c1d10dc55c11b_Helicopter-Transfer.avif |  | video, —, 140 КБ | — | видео, не используем |  |  |
| Helicopter tours/686c875d48f548112a6712dd_Canggu-Uluwatu-Helicopter-Tour.avif |  | video, —, 294 КБ | — | видео, не используем |  |  |
| Helicopter tours/686c875e6b6dce68c8bfd04b_Uluwatu-Helicopter-Tour-4.avif |  | video, —, 99 КБ | — | видео, не используем |  |  |
| Helicopter tours/686c875ebf82de1e6373575d_Volcanoes-and-Islands.avif |  | video, —, 242 КБ | — | видео, не используем |  |  |
| Helicopter tours/686c875fd7cb5ccc86b44931_Helicopter-Tour-Book-24.avif |  | video, —, 242 КБ | — | видео, не используем |  |  |
| Helicopter tours/68ad45123e22423f130e68c2_Nusa Penida Helicopter Tour 2.avif |  | video, —, 41 КБ | — | видео, не используем |  |  |
| Helicopter tours/unnamed (1).webp | 1 | webp, 1360x765, 181 КБ | — | unsorted |  | тура на сайте нет |
| Helicopter tours/unnamed (2).webp | 2 | webp, 1080x608, 83 КБ | — | unsorted |  | тура на сайте нет |
| Helicopter tours/unnamed (3).webp | 3 | webp, 1080x608, 139 КБ | — | unsorted |  | тура на сайте нет |
| Helicopter tours/unnamed (4).webp | 4 | webp, 1080x720, 215 КБ | — | unsorted |  | тура на сайте нет |
| Helicopter tours/unnamed.webp | 5 | webp, 1080x720, 84 КБ | — | unsorted |  | тура на сайте нет |
| Jeep tour/4654cfd5-3c9d-488e-bf84-d045ea5967b4.jpg | 1 | jpeg, 1200x1600, 85 КБ | jeep | запас | силуэты на закате |  |
| Jeep tour/9cc64791-645f-4b85-aced-3e3faa7fe99c.jpg | 2 | jpeg, 3120x4160, 870 КБ | jeep | gallery → `tours/jeep/02.jpg` | гостья на голубом джипе на рассвете | лицо гостьи |
| Jeep tour/IMG-20240728-WA0015.jpg | 3 | jpeg, 1280x852, 115 КБ | jeep | cover → `tours/jeep/cover.jpg` | гостья на крыше джипа у Батура | лицо гостьи |
| Jeep tour/IMG-20240730-WA0018.jpg | 4 | jpeg, 898x1280, 81 КБ | jeep | запас | гостья на рассвете | лицо гостьи |
| Jeep tour/IMG-20240730-WA0021.jpg | 5 | jpeg, 960x1280, 102 КБ | jeep | запас | гость за рулём зелёного джипа | лицо гостя крупно |
| Jeep tour/IMG-20240730-WA0026.jpg | 6 | jpeg, 960x1280, 242 КБ | jeep | gallery → `tours/jeep/07.jpg` | компания у джипа | лица гостей |
| Jeep tour/IMG-20240730-WA0028.jpg | 7 | jpeg, 960x1280, 69 КБ | jeep | вариант тура → `tours/jeep/batur-safari.jpg` | гостья на крыше джипа на рассвете | лицо не видно |
| Jeep tour/IMG-20240730-WA0029.jpg | 8 | jpeg, 960x1280, 184 КБ | jeep | gallery → `tours/jeep/06.jpg` | гостья у красного джипа | лицо гостьи |
| Jeep tour/IMG_2022.PNG | 9 | jpeg, 1290x952, 1089 КБ | jeep | gallery → `tours/jeep/03.jpg` | пара на джипе на рассвете | лица гостей |
| Jeep tour/IMG_3130.PNG | 10 | jpeg, 1320x1736, 480 КБ | jeep | gallery → `tours/jeep/01.jpg` | гостья на жёлтом джипе | лицо мелко |
| Jeep tour/IMG_5894.DNG |  | video, —, 16717 КБ | jeep | видео, не используем |  |  |
| Jeep tour/d98b68a4-2f17-4167-9bb9-574233de2e8a.jpg | 11 | jpeg, 768x1024, 110 КБ | jeep | gallery → `tours/jeep/04.jpg` | пара у зелёного джипа | лица гостей |
| Jeep tour/ef892baf-e024-43d3-94b7-f953d7c35921.jpg | 12 | jpeg, 3024x4032, 972 КБ | jeep | gallery → `tours/jeep/05.jpg` | двое на джипе на лавовом поле | лица мелко |
| Jet ski/2.5-hours-package.mp4 |  | video, —, 4773 КБ | jet-ski | видео, не используем |  |  |
| Jet ski/2026-03-07.webp | 1 | webp, 765x1020, 130 КБ | jet-ski | запас | двое на гидроциклах у скал |  |
| Jet ski/2026-03-11 (1).webp | 2 | webp, 526x1020, 42 КБ | jet-ski | запас | гостья на гидроцикле, самолёт |  |
| Jet ski/4hours-packages-new.mp4 |  | video, —, 4508 КБ | jet-ski | видео, не используем |  |  |
| Jet ski/ALANA-JETSKI-BALI-768x768.png | 3 | png, 768x768, 465 КБ | jet-ski | запас | двое на гидроцикле, логотип ALANA |  |
| Jet ski/ALANA-JETSKI-WATERSPORT-IN-BALI-225x300.jpg | 4 | jpeg, 225x300, 15 КБ | jet-ski | reject | гидроцикл на закате | слишком маленькое, 225px |
| Jet ski/GILI-Lombok-Adventure-768x768.png | 5 | png, 768x768, 760 КБ | jet-ski | запас | группа гидроциклов у скал |  |
| Jet ski/IMG-11.jpg | 6 | jpeg, 1617x1466, 394 КБ | jet-ski | cover → `tours/jet-ski/cover.jpg` | двое на гидроцикле в брызгах | лица гостей |
| Jet ski/IMG-15.jpg | 7 | jpeg, 1392x1259, 390 КБ | jet-ski | gallery → `tours/jet-ski/01.jpg` | гидроциклы у морского грота |  |
| Jet ski/JETSKI-SEADOO17AN-103-768x768.png | 8 | png, 768x768, 575 КБ | jet-ski | запас | гидроциклы с флагами |  |
| Jet ski/SINGLE-DRIVE-PLAY-IN-JETSKI.png | 9 | png, 480x480, 322 КБ | jet-ski | запас | гостья на гидроцикле | маленькое |
| Jet ski/TWO-PLAYERS-PLAYING-JETSKI-IN-BALI.png | 10 | png, 720x720, 577 КБ | jet-ski | запас | двое на гидроциклах | маленькое |
| Jet ski/freedom-double-ride.webp | 11 | webp, 600x400, 42 КБ | jet-ski | запас | пара на гидроцикле | лица гостей |
| Jet ski/freedom-solo-ride.webp | 12 | webp, 600x400, 32 КБ | jet-ski | запас | гость на гидроцикле | лицо гостя |
| Jet ski/jpeg.webp | 13 | webp, 572x1020, 87 КБ | jet-ski | запас | гидроцикл сверху |  |
| Jet ski/unnamed (1).webp | 14 | webp, 1020x1020, 171 КБ | jet-ski | gallery → `tours/jet-ski/02.jpg` | прыжок на волне |  |
| Jet ski/unnamed (2).webp | 15 | webp, 1360x1020, 164 КБ | jet-ski | gallery → `tours/jet-ski/03.jpg` | группа на старте | лица гостей |
| Jet ski/unnamed (3).webp | 16 | webp, 765x1020, 196 КБ | jet-ski | запас | гостья у гидроциклов | лицо гостьи |
| Jet ski/unnamed (4).webp | 17 | webp, 1360x905, 180 КБ | jet-ski | gallery → `tours/jet-ski/04.jpg` | гидроциклы у аэропорта |  |
| Jet ski/unnamed (5).webp | 18 | webp, 765x1020, 165 КБ | jet-ski | запас | гидроцикл на прицепе |  |
| Jet ski/unnamed (6).webp | 19 | webp, 765x1020, 134 КБ | jet-ski | запас | двое на гидроциклах у берега | лица гостей |
| Jet ski/unnamed (7).webp | 20 | webp, 1360x1020, 199 КБ | jet-ski | gallery → `tours/jet-ski/05.jpg` | гостья стоит на гидроцикле на закате | лицо гостьи |
| Jet ski/unnamed (8).webp | 21 | webp, 765x1020, 90 КБ | jet-ski | запас | двое на гидроцикле, самолёт | лица гостей |
| Jet ski/unnamed.webp | 22 | webp, 765x1020, 171 КБ | jet-ski | запас | гостья на гидроцикле у берега |  |
| Jet ski stand up/1.jpg | 1 | jpeg, 1080x1920, 338 КБ | — | unsorted |  | тура на сайте нет |
| Jet ski stand up/10.MOV |  | video, —, 31932 КБ | — | видео, не используем |  |  |
| Jet ski stand up/12.MOV |  | video, —, 38088 КБ | — | видео, не используем |  |  |
| Jet ski stand up/2.jpg | 2 | jpeg, 1080x1920, 352 КБ | — | unsorted |  | тура на сайте нет |
| Jet ski stand up/3.jpg | 3 | jpeg, 2160x3840, 1658 КБ | — | unsorted |  | тура на сайте нет |
| Jet ski stand up/4.jpg | 4 | jpeg, 1080x1920, 453 КБ | — | unsorted |  | тура на сайте нет |
| Jet ski stand up/5.mov |  | video, —, 55240 КБ | — | видео, не используем |  |  |
| Jet ski stand up/6.JPG | 5 | jpeg, 2704x1520, 2773 КБ | — | unsorted |  | тура на сайте нет |
| Jet ski stand up/7.JPG | 6 | jpeg, 2704x1520, 2743 КБ | — | unsorted |  | тура на сайте нет |
| Manta ray snorkelling/images (1).jpg | 1 | jpeg, 678x452, 20 КБ | snorkeling | gallery → `tours/snorkeling/02.jpg` | снорклер рядом с мантой | маленькое, 678px |
| Manta ray snorkelling/images (2).jpg | 2 | jpeg, 547x365, 22 КБ | snorkeling | запас | манта над рифом | маленькое |
| Manta ray snorkelling/images (3).jpg | 3 | jpeg, 547x365, 40 КБ | snorkeling | запас | снорклеры и манта сверху | маленькое |
| Manta ray snorkelling/images (4).jpg | 4 | jpeg, 335x597, 32 КБ | snorkeling | запас | снорклер над мантой | маленькое |
| Manta ray snorkelling/images (5).jpg | 5 | jpeg, 678x452, 19 КБ | snorkeling | gallery → `tours/snorkeling/03.jpg` | манта над пловцом | маленькое, 678px |
| Manta ray snorkelling/images (6).jpg | 6 | jpeg, 547x365, 15 КБ | snorkeling | запас | снорклер и манта | маленькое |
| Manta ray snorkelling/images.jpg | 7 | jpeg, 547x365, 18 КБ | snorkeling | запас | снорклеры и три манты | маленькое |
| Phinisi cruise ship dinner/images (1).jpg | 1 | jpeg, 547x365, 25 КБ | — | unsorted |  | тура на сайте нет |
| Phinisi cruise ship dinner/images (2).jpg | 2 | jpeg, 547x365, 34 КБ | — | unsorted |  | тура на сайте нет |
| Phinisi cruise ship dinner/images (3).jpg | 3 | jpeg, 565x353, 26 КБ | — | unsorted |  | тура на сайте нет |
| Phinisi cruise ship dinner/images (4).jpg | 4 | jpeg, 547x365, 39 КБ | — | unsorted |  | тура на сайте нет |
| Phinisi cruise ship dinner/images (5).jpg | 5 | jpeg, 727x275, 11 КБ | — | unsorted |  | тура на сайте нет |
| Phinisi cruise ship dinner/images (6).jpg | 6 | jpeg, 399x501, 26 КБ | — | unsorted |  | тура на сайте нет |
| Phinisi cruise ship dinner/images (7).jpg | 7 | jpeg, 480x640, 53 КБ | — | unsorted |  | тура на сайте нет |
| Phinisi cruise ship dinner/images.jpg | 8 | jpeg, 547x365, 25 КБ | — | unsorted |  | тура на сайте нет |
| Rafting/DSC_0096.webp | 1 | webp, 1200x802, 272 КБ | — | unsorted |  | тура на сайте нет |
| Rafting/DSC_5179.webp | 2 | webp, 1200x802, 271 КБ | — | unsorted |  | тура на сайте нет |
| Rafting/PAY00156-scaled-e1738910716447.webp | 3 | webp, 1200x800, 130 КБ | — | unsorted |  | тура на сайте нет |
| Rafting/PAY00609-scaled-e1738910699203.webp | 4 | webp, 1200x800, 124 КБ | — | unsorted |  | тура на сайте нет |
| Rafting/PAY06608-scaled-e1738910681895 (1).webp | 5 | webp, 1200x800, 110 КБ | — | unsorted |  | тура на сайте нет |
| Rafting/PAY06608-scaled-e1738910681895.webp | 6 | webp, 1200x800, 110 КБ | — | unsorted |  | тура на сайте нет |
| Rafting/rafting-action-2.jpg | 7 | jpeg, 1600x1066, 252 КБ | — | unsorted |  | тура на сайте нет |
| Rafting/rafting-family-1.jpg | 8 | jpeg, 1600x897, 271 КБ | — | unsorted |  | тура на сайте нет |
| Snorkelling/1.jpeg | 1 | jpeg, 720x720, 98 КБ | snorkeling | gallery → `tours/snorkeling/01.jpg` | снорклеры над рифом со статуей |  |
| Snorkelling/2.jpeg | 2 | jpeg, 481x322, 47 КБ | snorkeling | запас | кормление рыб | маленькое, 481px |
| Snorkelling/2025-01-17.jpg | 3 | jpeg, 141x101, 8 КБ | snorkeling | reject | дайвер с рыбами | слишком маленькое, 141px |
| Snorkelling/image (1).jpg | 4 | jpeg, 263x222, 72 КБ | snorkeling | reject | лодка у берега | слишком маленькое |
| Snorkelling/image (2).jpg | 5 | jpeg, 263x222, 81 КБ | snorkeling | reject | снорклеры у берега | слишком маленькое |
| Snorkelling/image (3).jpg | 6 | jpeg, 263x222, 80 КБ | snorkeling | reject | снорклер среди рыб | слишком маленькое |
| Snorkelling/image (4).jpg | 7 | jpeg, 263x222, 99 КБ | snorkeling | reject | снорклеры с рыбами | слишком маленькое |
| Snorkelling/images (7).jpg | 8 | jpeg, 559x357, 34 КБ | snorkeling | запас | снорклеры с рыбами | маленькое, 559px |
| Snorkelling/images.jpg | 9 | jpeg, 547x365, 31 КБ | snorkeling | запас | снорклер показывает палец вверх | маленькое, 547px |
| Snorkelling/snorkeling.png | 10 | png, 484x384, 301 КБ | — | unsorted | дайвер у рифа | маленькое; это дайвинг, не снорклинг |
| Snorkelling/unnamed (1).webp | 11 | webp, 1360x767, 168 КБ | snorkeling | запас | двое в масках у лодки | размыто |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.04 (1).jpeg | 1 | jpeg, 800x1000, 94 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.04 (2).jpeg | 2 | jpeg, 800x450, 37 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.04.jpeg | 3 | jpeg, 800x800, 61 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.05 (1).jpeg | 4 | jpeg, 747x1600, 173 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.05 (2).jpeg | 5 | jpeg, 800x1067, 93 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.05.jpeg | 6 | jpeg, 800x373, 65 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.06 (1).jpeg | 7 | jpeg, 800x450, 32 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.06 (2).jpeg | 8 | jpeg, 700x450, 60 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.06.jpeg | 9 | jpeg, 800x373, 56 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.07 (1).jpeg | 10 | jpeg, 700x450, 48 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.07.jpeg | 11 | jpeg, 700x450, 26 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.08 (1).jpeg | 12 | jpeg, 700x450, 54 КБ | — | unsorted |  | тура на сайте нет |
| Sparefishing/WhatsApp Image 2026-11-27 at 12.08.08.jpeg | 13 | jpeg, 700x450, 53 КБ | — | unsorted |  | тура на сайте нет |
| Sunset cruise local boat/WhatsApp Image 2026-11-27 at 11.50.28 (1).jpeg | 1 | jpeg, 4160x3120, 1161 КБ | traditional-boat | cover → `tours/traditional-boat/cover.jpg` | гостья в шляпе на носу лодки, закат |  |
| Sunset cruise local boat/WhatsApp Image 2026-11-27 at 11.50.28.jpeg | 2 | jpeg, 4160x3120, 1072 КБ | traditional-boat | gallery → `tours/traditional-boat/01.jpg` | гости на лодке плывут к закату | лица со спины |
| Sunset cruise local boat/WhatsApp Image 2026-11-27 at 11.50.29.jpeg | 3 | jpeg, 4160x3120, 695 КБ | traditional-boat | gallery → `tours/traditional-boat/02.jpg` | гости фотографируют закат | лица частично |
| Sunset cruise local boat/WhatsApp Image 2026-11-27 at 11.50.30.jpeg | 4 | jpeg, 3120x4160, 1683 КБ | traditional-boat | gallery → `tours/traditional-boat/03.jpg` | две гостьи на лодке, закат | лица гостей |

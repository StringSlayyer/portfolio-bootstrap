// Generováno skriptem tools/optimize-images.py – needitovat ručně.
const FOTKY = {
 "categories": [
  {
   "id": "noc",
   "label": {
    "cs": "Noc",
    "en": "Night"
   }
  },
  {
   "id": "polarni-zare",
   "label": {
    "cs": "Polární záře",
    "en": "Aurora"
   }
  },
  {
   "id": "priroda",
   "label": {
    "cs": "Příroda",
    "en": "Nature"
   }
  },
  {
   "id": "mesto",
   "label": {
    "cs": "Město",
    "en": "City"
   }
  },
  {
   "id": "zvirata",
   "label": {
    "cs": "Zvířata",
    "en": "Animals"
   }
  },
  {
   "id": "motorky",
   "label": {
    "cs": "Motorky",
    "en": "Motorbikes"
   }
  }
 ],
 "carousel": [
  {
   "src": "assets/img/carousel/img_1972_ps1.webp",
   "w": 2000,
   "h": 1333,
   "id": "carousel-img_1972_ps1"
  },
  {
   "src": "assets/img/carousel/img_6453.webp",
   "w": 2000,
   "h": 1333,
   "date": "2024-01-06",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/3.5",
   "shutter": "15 s",
   "iso": 1600,
   "focal": "18 mm",
   "id": "carousel-img_6453"
  },
  {
   "src": "assets/img/carousel/img_7862_ps.webp",
   "w": 2000,
   "h": 1333,
   "id": "carousel-img_7862_ps"
  },
  {
   "src": "assets/img/carousel/img_9283.webp",
   "w": 2000,
   "h": 1333,
   "date": "2022-09-02",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/5",
   "shutter": "1/500 s",
   "iso": 100,
   "focal": "40 mm",
   "id": "carousel-img_9283"
  }
 ],
 "portret": [
  {
   "src": "assets/img/portret/img_0406.webp",
   "w": 800,
   "h": 754,
   "date": "2024-03-30",
   "camera": "Canon EOS 4000D",
   "aperture": "f/5.6",
   "shutter": "1/160 s",
   "iso": 400,
   "focal": "55 mm",
   "id": "portret-img_0406"
  }
 ],
 "projekty": [],
 "gallery": [
  {
   "src": "assets/img/galerie/zvirata/kocka.webp",
   "w": 1067,
   "h": 1600,
   "thumb": "assets/img/galerie/zvirata/kocka-thumb.webp",
   "tw": 400,
   "th": 600,
   "date": "2025-08-01",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/4",
   "shutter": "1/400 s",
   "iso": 400,
   "focal": "28 mm",
   "id": "galerie-zvirata-kocka",
   "title": {
    "cs": "Kočka u okna",
    "en": "Cat by the window"
   },
   "category": "zvirata"
  },
  {
   "src": "assets/img/galerie/mesto/img_2355.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/mesto/img_2355-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2025-07-30",
   "camera": "Canon EOS 4000D",
   "lens": "EF75-300mm f/4-5.6",
   "aperture": "f/6.3",
   "shutter": "1/500 s",
   "iso": 100,
   "focal": "180 mm",
   "id": "galerie-mesto-img_2355",
   "title": {
    "cs": "Hodiny na věži",
    "en": "Tower clocks"
   },
   "category": "mesto"
  },
  {
   "src": "assets/img/galerie/mesto/img_2380.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/mesto/img_2380-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2025-07-30",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/6.3",
   "shutter": "1/640 s",
   "iso": 100,
   "focal": "27 mm",
   "id": "galerie-mesto-img_2380",
   "title": {
    "cs": "Gotické okno",
    "en": "Gothic window"
   },
   "category": "mesto"
  },
  {
   "src": "assets/img/galerie/priroda/img_2187.webp",
   "w": 1067,
   "h": 1600,
   "thumb": "assets/img/galerie/priroda/img_2187-thumb.webp",
   "tw": 400,
   "th": 600,
   "date": "2025-07-29",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/5.6",
   "shutter": "1/250 s",
   "iso": 200,
   "focal": "18 mm",
   "id": "galerie-priroda-img_2187",
   "title": {
    "cs": "Skalní stěna",
    "en": "Rock face"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/img_2189.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/priroda/img_2189-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2025-07-29",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/5.6",
   "shutter": "1/250 s",
   "iso": 200,
   "focal": "18 mm",
   "id": "galerie-priroda-img_2189",
   "title": {
    "cs": "Vápencová skála",
    "en": "Limestone cliff"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/img_2250.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/priroda/img_2250-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2025-07-29",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/8",
   "shutter": "1/400 s",
   "iso": 100,
   "focal": "40 mm",
   "id": "galerie-priroda-img_2250",
   "title": {
    "cs": "Vinice",
    "en": "Vineyard"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/mesto/img_2050.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/mesto/img_2050-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2025-07-26",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/4",
   "shutter": "1/500 s",
   "iso": 100,
   "focal": "18 mm",
   "id": "galerie-mesto-img_2050",
   "title": {
    "cs": "Střechy starého města",
    "en": "Old town rooftops"
   },
   "place": {
    "cs": "Olomouc",
    "en": "Olomouc"
   },
   "featured": true,
   "category": "mesto"
  },
  {
   "src": "assets/img/galerie/mesto/img_2051.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/mesto/img_2051-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2025-07-26",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/4",
   "shutter": "1/500 s",
   "iso": 100,
   "focal": "18 mm",
   "id": "galerie-mesto-img_2051",
   "title": {
    "cs": "Věž nad střechami",
    "en": "Spire above the rooftops"
   },
   "place": {
    "cs": "Olomouc",
    "en": "Olomouc"
   },
   "category": "mesto"
  },
  {
   "src": "assets/img/galerie/mesto/img_2054.webp",
   "w": 1067,
   "h": 1600,
   "thumb": "assets/img/galerie/mesto/img_2054-thumb.webp",
   "tw": 400,
   "th": 600,
   "date": "2025-07-26",
   "camera": "Canon EOS 4000D",
   "lens": "EF75-300mm f/4-5.6",
   "aperture": "f/5",
   "shutter": "1/400 s",
   "iso": 100,
   "focal": "200 mm",
   "id": "galerie-mesto-img_2054",
   "title": {
    "cs": "Gotická věž z dálky",
    "en": "Gothic spire from afar"
   },
   "place": {
    "cs": "Olomouc",
    "en": "Olomouc"
   },
   "category": "mesto"
  },
  {
   "src": "assets/img/galerie/mesto/img_2061.webp",
   "w": 1067,
   "h": 1600,
   "thumb": "assets/img/galerie/mesto/img_2061-thumb.webp",
   "tw": 400,
   "th": 600,
   "date": "2025-07-26",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/4",
   "shutter": "1/320 s",
   "iso": 100,
   "focal": "18 mm",
   "id": "galerie-mesto-img_2061",
   "title": {
    "cs": "Průčelí katedrály",
    "en": "Cathedral facade"
   },
   "place": {
    "cs": "Olomouc",
    "en": "Olomouc"
   },
   "category": "mesto"
  },
  {
   "src": "assets/img/galerie/mesto/img_2064.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/mesto/img_2064-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2025-07-26",
   "camera": "Canon EOS 4000D",
   "lens": "EF75-300mm f/4-5.6",
   "aperture": "f/4.5",
   "shutter": "1/320 s",
   "iso": 100,
   "focal": "100 mm",
   "id": "galerie-mesto-img_2064",
   "title": {
    "cs": "Kamenní světci",
    "en": "Stone saints"
   },
   "place": {
    "cs": "Olomouc",
    "en": "Olomouc"
   },
   "category": "mesto"
  },
  {
   "src": "assets/img/galerie/priroda/img_2069.webp",
   "w": 1067,
   "h": 1600,
   "thumb": "assets/img/galerie/priroda/img_2069-thumb.webp",
   "tw": 400,
   "th": 600,
   "date": "2025-07-26",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/4",
   "shutter": "1/250 s",
   "iso": 400,
   "focal": "25 mm",
   "id": "galerie-priroda-img_2069",
   "title": {
    "cs": "Vodopád",
    "en": "Waterfall"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/noc/img_1589.webp",
   "w": 948,
   "h": 1600,
   "thumb": "assets/img/galerie/noc/img_1589-thumb.webp",
   "tw": 356,
   "th": 600,
   "date": "2024-08-11",
   "camera": "Canon EOS 4000D",
   "aperture": "f/4",
   "shutter": "48 s",
   "iso": 1600,
   "focal": "18 mm",
   "id": "galerie-noc-img_1589",
   "title": {
    "cs": "Hvězdné nebe s meteorem",
    "en": "Starry sky with a meteor"
   },
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/noc/img_6451.webp",
   "w": 1600,
   "h": 1066,
   "thumb": "assets/img/galerie/noc/img_6451-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2024-01-06",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/3.5",
   "shutter": "15 s",
   "iso": 1600,
   "focal": "18 mm",
   "id": "galerie-noc-img_6451",
   "title": {
    "cs": "Orion nad krajinou",
    "en": "Orion above the landscape"
   },
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/noc/img_6453.webp",
   "w": 1600,
   "h": 1066,
   "thumb": "assets/img/galerie/noc/img_6453-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2024-01-06",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/3.5",
   "shutter": "15 s",
   "iso": 1600,
   "focal": "18 mm",
   "id": "galerie-noc-img_6453",
   "title": {
    "cs": "Zimní noc nad obzorem",
    "en": "Winter night above the horizon"
   },
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/noc/img_9283.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/noc/img_9283-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2022-09-02",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/5",
   "shutter": "1/500 s",
   "iso": 100,
   "focal": "40 mm",
   "id": "galerie-noc-img_9283",
   "title": {
    "cs": "Západ slunce v trávě",
    "en": "Sunset through the grass"
   },
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/zvirata/b-img_7219.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/zvirata/b-img_7219-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2022-06-18",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/4",
   "shutter": "1/500 s",
   "iso": 400,
   "focal": "27 mm",
   "id": "galerie-zvirata-b-img_7219",
   "title": {
    "cs": "Štěně v trávě",
    "en": "Puppy in the grass"
   },
   "category": "zvirata"
  },
  {
   "src": "assets/img/galerie/priroda/img_5337.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/priroda/img_5337-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2022-03-01",
   "id": "galerie-priroda-img_5337",
   "title": {
    "cs": "Suché listí",
    "en": "Dry leaves"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/voda_kratka_zaverka2.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/priroda/voda_kratka_zaverka2-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2021-10-04",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/5.6",
   "shutter": "1/3200 s",
   "iso": 400,
   "focal": "55 mm",
   "id": "galerie-priroda-voda_kratka_zaverka2",
   "title": {
    "cs": "Jez, krátká závěrka",
    "en": "Weir, fast shutter"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/rybiz_slunce.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/priroda/rybiz_slunce-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2021-07-23",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/29",
   "shutter": "1/125 s",
   "iso": 800,
   "focal": "40 mm",
   "id": "galerie-priroda-rybiz_slunce",
   "title": {
    "cs": "Rybíz v protisvětle",
    "en": "Currants against the sun"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/img_0492.webp",
   "w": 1600,
   "h": 1070,
   "thumb": "assets/img/galerie/priroda/img_0492-thumb.webp",
   "tw": 600,
   "th": 401,
   "date": "2021-07-15",
   "id": "galerie-priroda-img_0492",
   "title": {
    "cs": "Šišky",
    "en": "Pine cones"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/img_0529.webp",
   "w": 1600,
   "h": 1115,
   "thumb": "assets/img/galerie/priroda/img_0529-thumb.webp",
   "tw": 600,
   "th": 418,
   "date": "2021-07-15",
   "id": "galerie-priroda-img_0529",
   "title": {
    "cs": "Hřib v mechu",
    "en": "Mushroom in the moss"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/voda_dlouha_zaverka.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/priroda/voda_dlouha_zaverka-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2021-07-12",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/29",
   "shutter": "2 s",
   "iso": 100,
   "focal": "30 mm",
   "id": "galerie-priroda-voda_dlouha_zaverka",
   "title": {
    "cs": "Lesní potok, dlouhá závěrka",
    "en": "Forest stream, long exposure"
   },
   "featured": true,
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/img_0112.webp",
   "w": 1571,
   "h": 1149,
   "thumb": "assets/img/galerie/priroda/img_0112-thumb.webp",
   "tw": 600,
   "th": 439,
   "date": "2021-07-11",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/4.5",
   "shutter": "1/125 s",
   "iso": 100,
   "focal": "34 mm",
   "id": "galerie-priroda-img_0112",
   "title": {
    "cs": "Fialový květ",
    "en": "Purple bloom"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/zvirata/miky_plysak.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/zvirata/miky_plysak-thumb.webp",
   "tw": 600,
   "th": 400,
   "date": "2021-04-16",
   "camera": "Canon EOS 4000D",
   "lens": "EF-S18-55mm f/3.5-5.6 III",
   "aperture": "f/4",
   "shutter": "1/50 s",
   "iso": 3200,
   "focal": "27 mm",
   "id": "galerie-zvirata-miky_plysak",
   "title": {
    "cs": "Miky s plyšákem",
    "en": "Miky with a plush toy"
   },
   "category": "zvirata"
  },
  {
   "src": "assets/img/galerie/mesto/ig-vanocni-ulice.webp",
   "w": 1440,
   "h": 972,
   "thumb": "assets/img/galerie/mesto/ig-vanocni-ulice-thumb.webp",
   "tw": 600,
   "th": 405,
   "id": "galerie-mesto-ig-vanocni-ulice",
   "title": {
    "cs": "Vánoční světla na ulici",
    "en": "Christmas lights on the street"
   },
   "category": "mesto"
  },
  {
   "src": "assets/img/galerie/mesto/ig-vez.webp",
   "w": 1080,
   "h": 720,
   "thumb": "assets/img/galerie/mesto/ig-vez-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-mesto-ig-vez",
   "title": {
    "cs": "Věž pod bouřkovým nebem",
    "en": "Tower under a stormy sky"
   },
   "category": "mesto"
  },
  {
   "src": "assets/img/galerie/mesto/ig-zamek.webp",
   "w": 1080,
   "h": 607,
   "thumb": "assets/img/galerie/mesto/ig-zamek-thumb.webp",
   "tw": 600,
   "th": 337,
   "id": "galerie-mesto-ig-zamek",
   "title": {
    "cs": "Zámek nad lesy",
    "en": "Castle above the forest"
   },
   "category": "mesto"
  },
  {
   "src": "assets/img/galerie/motorky/ig-motorka-1.webp",
   "w": 1285,
   "h": 1600,
   "thumb": "assets/img/galerie/motorky/ig-motorka-1-thumb.webp",
   "tw": 482,
   "th": 600,
   "id": "galerie-motorky-ig-motorka-1",
   "title": {
    "cs": "Motorkář na polní cestě",
    "en": "Rider on a dirt road"
   },
   "category": "motorky"
  },
  {
   "src": "assets/img/galerie/motorky/ig-motorka-2.webp",
   "w": 1440,
   "h": 959,
   "thumb": "assets/img/galerie/motorky/ig-motorka-2-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-motorky-ig-motorka-2",
   "title": {
    "cs": "V pohybu",
    "en": "In motion"
   },
   "category": "motorky"
  },
  {
   "src": "assets/img/galerie/motorky/ig-motorka-3.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/motorky/ig-motorka-3-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-motorky-ig-motorka-3",
   "title": {
    "cs": "BMW na letišti",
    "en": "BMW on the runway"
   },
   "featured": true,
   "category": "motorky"
  },
  {
   "src": "assets/img/galerie/motorky/ig-motorka-4.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/motorky/ig-motorka-4-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-motorky-ig-motorka-4",
   "title": {
    "cs": "Enduro v lese",
    "en": "Enduro in the forest"
   },
   "category": "motorky"
  },
  {
   "src": "assets/img/galerie/motorky/ig-motorka-5.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/motorky/ig-motorka-5-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-motorky-ig-motorka-5",
   "title": {
    "cs": "Enduro na lesní cestě",
    "en": "Enduro on a forest path"
   },
   "category": "motorky"
  },
  {
   "src": "assets/img/galerie/motorky/ig-motorka-6.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/motorky/ig-motorka-6-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-motorky-ig-motorka-6",
   "title": {
    "cs": "Roztočené kolo",
    "en": "Spinning wheel"
   },
   "category": "motorky"
  },
  {
   "src": "assets/img/galerie/motorky/ig-motorka-7.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/motorky/ig-motorka-7-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-motorky-ig-motorka-7",
   "title": {
    "cs": "Skok na motokrosce",
    "en": "Motocross jump"
   },
   "category": "motorky"
  },
  {
   "src": "assets/img/galerie/motorky/ig-motorka-8.webp",
   "w": 1440,
   "h": 1062,
   "thumb": "assets/img/galerie/motorky/ig-motorka-8-thumb.webp",
   "tw": 600,
   "th": 443,
   "id": "galerie-motorky-ig-motorka-8",
   "title": {
    "cs": "Yamaha při západu slunce",
    "en": "Yamaha at sunset"
   },
   "featured": true,
   "category": "motorky"
  },
  {
   "src": "assets/img/galerie/motorky/ig-motorka-9.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/motorky/ig-motorka-9-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-motorky-ig-motorka-9",
   "title": {
    "cs": "Dvě motorky",
    "en": "Two motorbikes"
   },
   "category": "motorky"
  },
  {
   "src": "assets/img/galerie/noc/ig-blesk.webp",
   "w": 1080,
   "h": 720,
   "thumb": "assets/img/galerie/noc/ig-blesk-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-noc-ig-blesk",
   "title": {
    "cs": "Blesk v noční bouřce",
    "en": "Lightning in a night storm"
   },
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/noc/ig-mlecna-draha-1.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/noc/ig-mlecna-draha-1-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-noc-ig-mlecna-draha-1",
   "title": {
    "cs": "Mléčná dráha nad obzorem",
    "en": "Milky Way above the horizon"
   },
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/noc/ig-mlecna-draha-2.webp",
   "w": 1280,
   "h": 1600,
   "thumb": "assets/img/galerie/noc/ig-mlecna-draha-2-thumb.webp",
   "tw": 480,
   "th": 600,
   "id": "galerie-noc-ig-mlecna-draha-2",
   "title": {
    "cs": "Mléčná dráha nad stromy",
    "en": "Milky Way above the trees"
   },
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/noc/ig-mlecna-draha-3.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/noc/ig-mlecna-draha-3-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-noc-ig-mlecna-draha-3",
   "title": {
    "cs": "Mléčná dráha a koruna stromu",
    "en": "Milky Way and a treetop"
   },
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/noc/ig-orion.webp",
   "w": 1080,
   "h": 719,
   "thumb": "assets/img/galerie/noc/ig-orion-thumb.webp",
   "tw": 600,
   "th": 399,
   "id": "galerie-noc-ig-orion",
   "title": {
    "cs": "Souhvězdí Orion",
    "en": "Orion constellation"
   },
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/noc/ig-star-trails-2.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/noc/ig-star-trails-2-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-noc-ig-star-trails-2",
   "title": {
    "cs": "Star trails za soumraku",
    "en": "Star trails at dusk"
   },
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/noc/img_1489-edit.webp",
   "w": 1083,
   "h": 1600,
   "thumb": "assets/img/galerie/noc/img_1489-edit-thumb.webp",
   "tw": 406,
   "th": 600,
   "id": "galerie-noc-img_1489-edit",
   "title": {
    "cs": "Mléčná dráha nad lesem",
    "en": "Milky Way above the forest"
   },
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/noc/img_1972_ps1.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/noc/img_1972_ps1-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-noc-img_1972_ps1",
   "title": {
    "cs": "Star trails nad stromy",
    "en": "Star trails above the trees"
   },
   "featured": true,
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/noc/img_7862_ps.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/noc/img_7862_ps-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-noc-img_7862_ps",
   "title": {
    "cs": "Mléčná dráha",
    "en": "Milky Way"
   },
   "featured": true,
   "category": "noc"
  },
  {
   "src": "assets/img/galerie/polarni-zare/ig-polarni-zare-1.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/polarni-zare/ig-polarni-zare-1-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-polarni-zare-ig-polarni-zare-1",
   "title": {
    "cs": "Polární záře nad věží",
    "en": "Aurora above the tower"
   },
   "featured": true,
   "category": "polarni-zare"
  },
  {
   "src": "assets/img/galerie/polarni-zare/ig-polarni-zare-2.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/polarni-zare/ig-polarni-zare-2-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-polarni-zare-ig-polarni-zare-2",
   "title": {
    "cs": "Zelená a růžová záře",
    "en": "Green and pink aurora"
   },
   "featured": true,
   "category": "polarni-zare"
  },
  {
   "src": "assets/img/galerie/polarni-zare/ig-polarni-zare-3.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/polarni-zare/ig-polarni-zare-3-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-polarni-zare-ig-polarni-zare-3",
   "title": {
    "cs": "Polární záře a osamělý strom",
    "en": "Aurora and a lone tree"
   },
   "category": "polarni-zare"
  },
  {
   "src": "assets/img/galerie/polarni-zare/ig-polarni-zare-4.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/polarni-zare/ig-polarni-zare-4-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-polarni-zare-ig-polarni-zare-4",
   "title": {
    "cs": "Polární záře mezi stromy",
    "en": "Aurora between the trees"
   },
   "category": "polarni-zare"
  },
  {
   "src": "assets/img/galerie/polarni-zare/ig-polarni-zare-5.webp",
   "w": 1600,
   "h": 1067,
   "thumb": "assets/img/galerie/polarni-zare/ig-polarni-zare-5-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-polarni-zare-ig-polarni-zare-5",
   "title": {
    "cs": "Fialové nebe nad věží",
    "en": "Purple sky above the tower"
   },
   "category": "polarni-zare"
  },
  {
   "src": "assets/img/galerie/priroda/ig-chrastavec.webp",
   "w": 1080,
   "h": 720,
   "thumb": "assets/img/galerie/priroda/ig-chrastavec-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-priroda-ig-chrastavec",
   "title": {
    "cs": "Fialový luční květ",
    "en": "Purple meadow flower"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/ig-kapka.webp",
   "w": 1080,
   "h": 810,
   "thumb": "assets/img/galerie/priroda/ig-kapka-thumb.webp",
   "tw": 600,
   "th": 450,
   "id": "galerie-priroda-ig-kapka",
   "title": {
    "cs": "Kapka a duha",
    "en": "Droplet and rainbow"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/ig-kvet-broskvone.webp",
   "w": 1080,
   "h": 1080,
   "thumb": "assets/img/galerie/priroda/ig-kvet-broskvone-thumb.webp",
   "tw": 600,
   "th": 600,
   "id": "galerie-priroda-ig-kvet-broskvone",
   "title": {
    "cs": "Květy broskvoně",
    "en": "Peach blossoms"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/ig-les-slunce.webp",
   "w": 1080,
   "h": 720,
   "thumb": "assets/img/galerie/priroda/ig-les-slunce-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-priroda-ig-les-slunce",
   "title": {
    "cs": "Slunce mezi stromy",
    "en": "Sun through the trees"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/ig-potok.webp",
   "w": 1080,
   "h": 720,
   "thumb": "assets/img/galerie/priroda/ig-potok-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-priroda-ig-potok",
   "title": {
    "cs": "Potok v lese",
    "en": "Forest creek"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/ig-zapad-slunce-1.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/priroda/ig-zapad-slunce-1-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-priroda-ig-zapad-slunce-1",
   "title": {
    "cs": "Západ slunce za trávou",
    "en": "Sunset behind the grass"
   },
   "featured": true,
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/priroda/ig-zapad-slunce-2.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/priroda/ig-zapad-slunce-2-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-priroda-ig-zapad-slunce-2",
   "title": {
    "cs": "Slunce v dlani",
    "en": "Sun in the palm"
   },
   "category": "priroda"
  },
  {
   "src": "assets/img/galerie/zvirata/ig-jezek.webp",
   "w": 1080,
   "h": 609,
   "thumb": "assets/img/galerie/zvirata/ig-jezek-thumb.webp",
   "tw": 600,
   "th": 338,
   "id": "galerie-zvirata-ig-jezek",
   "title": {
    "cs": "Ježek v trávě",
    "en": "Hedgehog in the grass"
   },
   "category": "zvirata"
  },
  {
   "src": "assets/img/galerie/zvirata/ig-kote-1.webp",
   "w": 1080,
   "h": 810,
   "thumb": "assets/img/galerie/zvirata/ig-kote-1-thumb.webp",
   "tw": 600,
   "th": 450,
   "id": "galerie-zvirata-ig-kote-1",
   "title": {
    "cs": "Kotě v košíku",
    "en": "Kitten in a basket"
   },
   "featured": true,
   "category": "zvirata"
  },
  {
   "src": "assets/img/galerie/zvirata/ig-motyl.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/zvirata/ig-motyl-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-zvirata-ig-motyl",
   "title": {
    "cs": "Babočka na květu",
    "en": "Peacock butterfly on a flower"
   },
   "featured": true,
   "category": "zvirata"
  },
  {
   "src": "assets/img/galerie/zvirata/ig-pes-1.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/zvirata/ig-pes-1-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-zvirata-ig-pes-1",
   "title": {
    "cs": "Zlatý pes",
    "en": "Golden dog"
   },
   "category": "zvirata"
  },
  {
   "src": "assets/img/galerie/zvirata/ig-pes-2.webp",
   "w": 1440,
   "h": 1010,
   "thumb": "assets/img/galerie/zvirata/ig-pes-2-thumb.webp",
   "tw": 600,
   "th": 421,
   "id": "galerie-zvirata-ig-pes-2",
   "title": {
    "cs": "Border kolie v trávě",
    "en": "Border collie in the grass"
   },
   "category": "zvirata"
  },
  {
   "src": "assets/img/galerie/zvirata/ig-pes-3.webp",
   "w": 1440,
   "h": 959,
   "thumb": "assets/img/galerie/zvirata/ig-pes-3-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-zvirata-ig-pes-3",
   "title": {
    "cs": "Pes ve skoku",
    "en": "Dog mid-jump"
   },
   "category": "zvirata"
  },
  {
   "src": "assets/img/galerie/zvirata/ig-pes-4.webp",
   "w": 1440,
   "h": 960,
   "thumb": "assets/img/galerie/zvirata/ig-pes-4-thumb.webp",
   "tw": 600,
   "th": 400,
   "id": "galerie-zvirata-ig-pes-4",
   "title": {
    "cs": "Chycený míč",
    "en": "Catching the ball"
   },
   "featured": true,
   "category": "zvirata"
  }
 ]
};

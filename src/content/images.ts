import type { ImageAssetMeta } from '../types';

// Helyileg optimalizált (AVIF + WebP, 640px és 1280px) sportfotó-metaadatok,
// valamint a fiktív edzők bináris fájl nélküli monogram-placeholderei.
export const IMAGE_ASSETS: Record<string, ImageAssetMeta> = {
  "hero-athlete": {
    "id": "hero-athlete",
    "alt": {
      "hu": "Fekete-fehér sportfotó ökölvívóról, aki koncentrált testtartással nehéz boxzsákon gyakorol sötét stúdiófényben",
      "en": "High-contrast monochrome photo of a boxer striking a heavy bag in directional studio lighting"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/91492606@N07/8353382846",
    "license": "BY",
    "author": "www.davidrosenphotography.com"
  },
  "community-group": {
    "id": "community-group",
    "alt": {
      "hu": "Csoportos küzdősport-edzés az edzőterem szőnyegén edzői felügyelettel és boxzsákokkal a háttérben",
      "en": "Group martial arts session on the mat under coach supervision with heavy bags in the background"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/127934495@N07/16557683067",
    "license": "PDM",
    "author": "DoD News Photos"
  },
  "first-session-gear": {
    "id": "first-session-gear",
    "alt": {
      "hu": "Közeli felvétel sportoló kezeiről, amint pamut kézbandázst teker az edzés előtt",
      "en": "Close-up of an athlete wrapping cotton hand wraps before a training session"
    },
    "width": 1280,
    "height": 960,
    "aspectRatio": "4:3",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/64000826@N08/5911904459",
    "license": "BY",
    "author": "Fort George G. Meade"
  },
  "competition-focus": {
    "id": "competition-focus",
    "alt": {
      "hu": "Két sportoló fejvédőben és kesztyűben ellenőrzött szituációs sparringot gyakorol a ringben",
      "en": "Two athletes in headgear and boxing gloves practicing supervised situational sparring"
    },
    "width": 1280,
    "height": 960,
    "aspectRatio": "4:3",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/60186309@N08/8113936171",
    "license": "BY",
    "author": "charliekjo"
  },
  "personal-training-pads": {
    "id": "personal-training-pads",
    "alt": {
      "hu": "Egyéni személyi edzés: edző kézpajzsot tart egy egyenes ütést végző sportolónak sötét edzőteremben",
      "en": "1-on-1 personal training session with a coach holding focus mitts for a straight punch in a dark gym"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "kind": "generated",
    "sourceLabel": "APEX AI Studio Generation",
    "sourceUrl": "Generated locally for APEX Combat Club portfolio",
    "license": "GENERATED ORIGINAL PROJECT ASSET",
    "author": "Google DeepMind Image Generation"
  },
  "discipline-boxing": {
    "id": "discipline-boxing",
    "alt": {
      "hu": "Ökölvívás páros gyakorlat: két sportoló fekete kesztyűben dolgozik a ringben",
      "en": "Boxing partner drill inside a dark ring with full leather gloves"
    },
    "width": 1280,
    "height": 960,
    "aspectRatio": "4:3",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/91492606@N07/8352332525",
    "license": "BY",
    "author": "www.davidrosenphotography.com"
  },
  "discipline-kickboxing": {
    "id": "discipline-kickboxing",
    "alt": {
      "hu": "Kick-box edzés: sportoló kontrollált köríves rúgást hajt végre pajzsra",
      "en": "Kickboxing athlete delivering a controlled roundhouse kick into pads"
    },
    "width": 1280,
    "height": 960,
    "aspectRatio": "4:3",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/157899269@N02/30694655007",
    "license": "BY",
    "author": "ShotbyAM1"
  },
  "discipline-k1": {
    "id": "discipline-k1",
    "alt": {
      "hu": "K-1 állóharc-gyakorlat dinamikus ütés-rúgás távolságban",
      "en": "K-1 rules stand-up exchange showcasing tight pocket guard and timing"
    },
    "width": 1280,
    "height": 960,
    "aspectRatio": "4:3",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/69062568@N02/39271035550",
    "license": "BY",
    "author": "Tiomax80"
  },
  "discipline-muay-thai": {
    "id": "discipline-muay-thai",
    "alt": {
      "hu": "Muay Thai edzés Thai pajzsokkal és közeli térdelési pozícióval",
      "en": "Muay Thai training using Thai pads and close-range knee mechanics"
    },
    "width": 1280,
    "height": 960,
    "aspectRatio": "4:3",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/157899269@N02/30694657147",
    "license": "BY",
    "author": "ShotbyAM1"
  },
  "discipline-bjj": {
    "id": "discipline-bjj",
    "alt": {
      "hu": "Brazil Jiu-Jitsu gi-ben: zárt guard pozíciós gyakorlás tatamin",
      "en": "Brazilian Jiu-Jitsu practitioners drilling closed guard mechanics in the gi"
    },
    "width": 1280,
    "height": 960,
    "aspectRatio": "4:3",
    "sourceLabel": "wikimedia",
    "sourceUrl": "https://commons.wikimedia.org/w/index.php?curid=20397743",
    "license": "BY",
    "author": "MartialArtsNomad.com"
  },
  "discipline-nogi": {
    "id": "discipline-nogi",
    "alt": {
      "hu": "No-Gi grappling: két sportoló kompressziós ruházatban gyakorolja a felső kontrollt",
      "en": "No-Gi grappling athletes working top control in compression wear"
    },
    "width": 1280,
    "height": 960,
    "aspectRatio": "4:3",
    "sourceLabel": "wikimedia",
    "sourceUrl": "https://commons.wikimedia.org/w/index.php?curid=27820678",
    "license": "BY",
    "author": "MartialArtsNomad.com"
  },
  "discipline-wrestling": {
    "id": "discipline-wrestling",
    "alt": {
      "hu": "Birkózóedzés: alacsony állású földrevitel és egyensúlykontroll szőnyegen",
      "en": "Wrestling mat practice demonstrating low-stance takedown control"
    },
    "width": 1280,
    "height": 960,
    "aspectRatio": "4:3",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/14913305@N00/8144894905",
    "license": "BY-SA",
    "author": "Chris Hunkeler"
  },
  "discipline-mma": {
    "id": "discipline-mma",
    "alt": {
      "hu": "MMA edzés: átmeneti földharc- és kontrollfeladat az edzőterem szőnyegén",
      "en": "MMA mixed-range ground control transition inside the training area"
    },
    "width": 1280,
    "height": 960,
    "aspectRatio": "4:3",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/76858203@N04/23429445105",
    "license": "PDM",
    "author": "Matt Hecht"
  },
  "discipline-strength": {
    "id": "discipline-strength",
    "alt": {
      "hu": "Erőnléti edzés a Performance Labban: kettlebell guggolás kontrollált testtartással",
      "en": "Strength and conditioning kettlebell squat drill inside the Performance Lab"
    },
    "width": 1280,
    "height": 960,
    "aspectRatio": "4:3",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/143842337@N03/33149062845",
    "license": "BY",
    "author": "ThoroughlyReviewed"
  },
  "coach-bence-kardos": {
    "id": "coach-bence-kardos",
    "alt": {
      "hu": "Kardos Bence fiktív vezető állóharc-edző monogramos helyőrző portréja",
      "en": "Generated monogram placeholder portrait for fictional Head Striking Coach Bence Kardos"
    },
    "width": 960,
    "height": 1280,
    "aspectRatio": "3:4",
    "kind": "monogram",
    "initials": "KB",
    "sourceLabel": "Generated monogram",
    "sourceUrl": "Generated locally for APEX Combat Club portfolio",
    "license": "GENERATED ORIGINAL PROJECT ASSET",
    "author": "APEX Design System"
  },
  "coach-reka-szabo": {
    "id": "coach-reka-szabo",
    "alt": {
      "hu": "Szabó Réka fiktív Muay Thai és Kick-box edző monogramos helyőrző portréja",
      "en": "Generated monogram placeholder portrait for fictional Muay Thai & Kickboxing Coach Réka Szabó"
    },
    "width": 960,
    "height": 1280,
    "aspectRatio": "3:4",
    "kind": "monogram",
    "initials": "SR",
    "sourceLabel": "Generated monogram",
    "sourceUrl": "Generated locally for APEX Combat Club portfolio",
    "license": "GENERATED ORIGINAL PROJECT ASSET",
    "author": "APEX Design System"
  },
  "coach-diego-silva": {
    "id": "coach-diego-silva",
    "alt": {
      "hu": "Diego Silva fiktív BJJ és földharc szakmai vezető monogramos helyőrző portréja",
      "en": "Generated monogram placeholder portrait for fictional BJJ & Ground Program Lead Diego Silva"
    },
    "width": 960,
    "height": 1280,
    "aspectRatio": "3:4",
    "kind": "monogram",
    "initials": "DS",
    "sourceLabel": "Generated monogram",
    "sourceUrl": "Generated locally for APEX Combat Club portfolio",
    "license": "GENERATED ORIGINAL PROJECT ASSET",
    "author": "APEX Design System"
  },
  "coach-zsombor-toth": {
    "id": "coach-zsombor-toth",
    "alt": {
      "hu": "Tóth Zsombor fiktív birkózás és No-Gi edző monogramos helyőrző portréja",
      "en": "Generated monogram placeholder portrait for fictional Wrestling & No-Gi Coach Zsombor Tóth"
    },
    "width": 960,
    "height": 1280,
    "aspectRatio": "3:4",
    "kind": "monogram",
    "initials": "TZ",
    "sourceLabel": "Generated monogram",
    "sourceUrl": "Generated locally for APEX Combat Club portfolio",
    "license": "GENERATED ORIGINAL PROJECT ASSET",
    "author": "APEX Design System"
  },
  "coach-noemi-horvath": {
    "id": "coach-noemi-horvath",
    "alt": {
      "hu": "Horváth Noémi fiktív erőnléti edző monogramos helyőrző portréja",
      "en": "Generated monogram placeholder portrait for fictional Strength & Conditioning Coach Noémi Horváth"
    },
    "width": 960,
    "height": 1280,
    "aspectRatio": "3:4",
    "kind": "monogram",
    "initials": "HN",
    "sourceLabel": "Generated monogram",
    "sourceUrl": "Generated locally for APEX Combat Club portfolio",
    "license": "GENERATED ORIGINAL PROJECT ASSET",
    "author": "APEX Design System"
  },
  "coach-adam-farkas": {
    "id": "coach-adam-farkas",
    "alt": {
      "hu": "Farkas Ádám fiktív MMA edző monogramos helyőrző portréja",
      "en": "Generated monogram placeholder portrait for fictional MMA Coach Ádám Farkas"
    },
    "width": 960,
    "height": 1280,
    "aspectRatio": "3:4",
    "kind": "monogram",
    "initials": "FA",
    "sourceLabel": "Generated monogram",
    "sourceUrl": "Generated locally for APEX Combat Club portfolio",
    "license": "GENERATED ORIGINAL PROJECT ASSET",
    "author": "APEX Design System"
  },
  "coach-levente-molnar": {
    "id": "coach-levente-molnar",
    "alt": {
      "hu": "Molnár Levente fiktív ökölvívó-edző monogramos helyőrző portréja",
      "en": "Generated monogram placeholder portrait for fictional Boxing Fundamentals Coach Levente Molnár"
    },
    "width": 960,
    "height": 1280,
    "aspectRatio": "3:4",
    "kind": "monogram",
    "initials": "ML",
    "sourceLabel": "Generated monogram",
    "sourceUrl": "Generated locally for APEX Combat Club portfolio",
    "license": "GENERATED ORIGINAL PROJECT ASSET",
    "author": "APEX Design System"
  },
  "coach-hana-kovacs": {
    "id": "coach-hana-kovacs",
    "alt": {
      "hu": "Kovács Hana fiktív kezdő program és kick-box edző monogramos helyőrző portréja",
      "en": "Generated monogram placeholder portrait for fictional Onboarding & Kickboxing Coach Hana Kovács"
    },
    "width": 960,
    "height": 1280,
    "aspectRatio": "3:4",
    "kind": "monogram",
    "initials": "KH",
    "sourceLabel": "Generated monogram",
    "sourceUrl": "Generated locally for APEX Combat Club portfolio",
    "license": "GENERATED ORIGINAL PROJECT ASSET",
    "author": "APEX Design System"
  },
  "facility-striking-zone": {
    "id": "facility-striking-zone",
    "alt": {
      "hu": "Striking Zone: felfüggesztett nehéz boxzsákok sora és mozgó sportolók sötét edzőteremben",
      "en": "Striking Zone interior featuring rows of suspended heavy punching bags"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/127934495@N07/16739072766",
    "license": "PDM",
    "author": "DoD News Photos"
  },
  "facility-grappling-arena": {
    "id": "facility-grappling-arena",
    "alt": {
      "hu": "Grappling Arena: tágas, tiszta tatamifelület párnázott gyakorlóterülettel",
      "en": "Grappling Arena spacious tatami mat surface during technical practice"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/194424926@N05/54372510309",
    "license": "BY-SA",
    "author": "PattayaPatrol"
  },
  "facility-mma-area": {
    "id": "facility-mma-area",
    "alt": {
      "hu": "MMA Training Area: tágas küzdősport-aréna köteles és falmenti gyakorlózónával",
      "en": "MMA Training Area wide interior view of ring and mat zones"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/116193477@N08/36873732832",
    "license": "BY-SA",
    "author": "Johnny Silvercloud"
  },
  "facility-performance-lab": {
    "id": "facility-performance-lab",
    "alt": {
      "hu": "Performance Lab: sorba rendezett kézisúlyzók és erőnléti állványok sötét környezetben",
      "en": "Performance Lab interior showing lined matte dumbbells and strength equipment"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "stocksnap",
    "sourceUrl": "https://stocksnap.io/photo/weights-dumbbells-QP7WI19WFG",
    "license": "CC0",
    "author": "Skitter Photo"
  },
  "journal-first-sport": {
    "id": "journal-first-sport",
    "alt": {
      "hu": "Közeli felvétel bőr bokszkesztyűkről sötét edzőtermi fényben",
      "en": "Close-up of leather boxing gloves in dramatic gym light"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/8550448@N07/2819582341",
    "license": "BY",
    "author": "modomatic"
  },
  "journal-striking-compare": {
    "id": "journal-striking-compare",
    "alt": {
      "hu": "Állóharcos sportoló egyenes távoltartó rúgást mutat be ringben",
      "en": "Stand-up martial artist demonstrating push-kick distance control in the ring"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/157899269@N02/44910942474",
    "license": "BY",
    "author": "ShotbyAM1"
  },
  "journal-bjj-nogi": {
    "id": "journal-bjj-nogi",
    "alt": {
      "hu": "Földharc-edzés felülnézetből a sötét tatamin",
      "en": "Overhead view of ground grappling technique on the dark mat"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/8400683@N07/2066477457",
    "license": "BY",
    "author": "c. bueno"
  },
  "journal-first-class": {
    "id": "journal-first-class",
    "alt": {
      "hu": "Fekete kézbandázs felhelyezése az első edzés előtt",
      "en": "Applying black cotton hand wraps before a first boxing session"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/56087830@N00/1464579404",
    "license": "BY",
    "author": "markhillary"
  },
  "journal-consistency": {
    "id": "journal-consistency",
    "alt": {
      "hu": "Edzőpadon ülő sportoló csuklóbandázzsal, mellette kettlebell és kézisúlyzó",
      "en": "Athlete seated on a bench adjusting wrist wraps beside a kettlebell and dumbbells"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/195165849@N04/51925624586",
    "license": "BY",
    "author": "our30"
  },
  "journal-etiquette": {
    "id": "journal-etiquette",
    "alt": {
      "hu": "Két gyakorlópartner csuklókontroll-gyakorlata a tatamin",
      "en": "Close-up of controlled partner wrist grip drill on the tatami mat"
    },
    "width": 1280,
    "height": 720,
    "aspectRatio": "16:9",
    "sourceLabel": "flickr",
    "sourceUrl": "https://www.flickr.com/photos/194424926@N05/54557381959",
    "license": "BY-SA",
    "author": "PattayaPatrol"
  }
};

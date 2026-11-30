// ==========================================================================
// VISUAL CHRONICLE DATA STORE — Rahul Sakhare, Ph.D., P.E.
// ==========================================================================
// Each object in window.GALLERY represents an event, presentation, workshop,
// or milestone rendered in a large, photography-first showcase layout.
// Multi-photo events (`photos: [...]`) display as a line-stacked deck that
// opens into a full-resolution swipeable Lightbox with full session details.
//
// Supported fields:
//   id          : Unique slug string
//   year        : Numeric year (e.g., 2026, 2025, ...)
//   date        : Short display date (e.g., "March 18, 2026")
//   timeRoom    : Optional session time & room shown inside Lightbox
//   category    : "podium" | "poster" | "workshop" | "awards" | "field"
//   badge       : Short session label shown in Lightbox (e.g., "Session 131 · Podium")
//   event       : Concise talk or session title shown below the photo
//   conference  : Optional conference / venue context shown alongside date
//   location    : City, State
//   caption     : Fallback summary when per-photo captions are omitted
//   people      : Short collaborator list (also shown compactly on front)
//   photos      : Array of { src, caption? } objects (or path strings)
//   image       : Single photo path (fallback when `photos` is omitted)
//   link        : Optional program/archive URL (null if none)
//   linkLabel   : Optional custom label for `link`
//   highlight   : true = key annual highlight; false = "+ Discover More"
// ==========================================================================

window.GALLERY = [
  {
    id: "road-school-2026-cv-uses",
    year: 2026,
    date: "March 18, 2026",
    timeRoom: "March 18, 2026 · 9:00–9:50 AM · Stewart Center 214 CD",
    category: "podium",
    badge: "Session 131 · Podium",
    event: "Real World Uses of Connected Vehicle Data",
    conference: "112th Purdue Road School",
    location: "West Lafayette, IN",
    caption: "Joint Purdue–INDOT session at the 112th Purdue Road School moderated by George McCue (INDOT).",
    people: [
      "Taylor Ruble (INDOT)",
      "Christopher Gartner (Purdue University)",
      "Rahul Sakhare (Purdue University)",
      "Matt Sagstetter (INDOT)"
    ],
    photos: [
      {
        src: "assets/img/gallery/2026_03_18_Road_School_Presentation_CV.JPG",
        caption: "Left to right: Taylor Ruble (INDOT), Christopher Gartner (Purdue University), Rahul Sakhare (Purdue University), and Matt Sagstetter (INDOT) during Session 131 ('Real World Uses of Connected Vehicle Data') in Stewart Center Room 214 CD."
      },
      {
        src: "assets/img/gallery/2026_03_18_Road_School_Presentation_CV2.JPG",
        caption: "Session discussion with attendees in Stewart Center Room 214 CD during the 'Real World Uses of Connected Vehicle Data' presentation."
      },
      {
        src: "assets/img/gallery/2026_03_18_Road_School_Presentation_CV3.JPG",
        caption: "Presenters addressing audience questions at the podium (left to right: Christopher Gartner, Taylor Ruble, Rahul Sakhare, and Matt Sagstetter; moderated by George McCue, INDOT)."
      }
    ],
    link: "https://docs.lib.purdue.edu/roadschool/2026/",
    linkLabel: "Purdue e-Pubs Archive ↗",
    highlight: true
  },
  {
    id: "jtrp-poster-2026",
    year: 2026,
    date: "March 4, 2026",
    timeRoom: "March 4, 2026 · Poster C-7 · Indiana Government Center South",
    category: "poster",
    badge: "Poster Session · JTRP",
    event: "JTRP Annual Poster Session 2026",
    conference: "Indiana Government Center South",
    location: "Indianapolis, IN",
    caption: "Presenting Poster C-7 on deriving systemwide granular segment-level traffic mobility performance metrics using connected vehicle data.",
    people: [
      "Roland Fegan (Deputy Commissioner of Construction, INDOT)",
      "Rahul Sakhare (Purdue University)"
    ],
    photos: [
      {
        src: "assets/img/gallery/2026_03_05_JTRP_Poster_Session_1.JPG",
        caption: "Poster C-7 discussion with Roland Fegan (Deputy Commissioner of Construction, INDOT) on deriving systemwide granular segment-level traffic mobility performance metrics using connected vehicle data."
      },
      {
        src: "assets/img/gallery/2026_03_05_JTRP_Poster_Session_2.JPG",
        caption: "Presenting the statewide connected vehicle mobility framework and corridor case studies at Poster C-7 during the JTRP Annual Poster Session 2026."
      },
      {
        src: "assets/img/gallery/2026_03_05_JTRP_Poster_Session_3.JPG",
        caption: "Sharing interactive data views on a tablet and discussing research findings with attendees at the Indiana Government Center South."
      }
    ],
    link: "https://doi.org/10.1007/s11116-026-10736-8",
    linkLabel: "Related Research Paper (DOI) ↗",
    highlight: true
  },
  {
    id: "jtrp-poster-2025",
    year: 2025,
    date: "February 19, 2025",
    timeRoom: "February 19, 2025 · Indiana Government Center South",
    category: "poster",
    badge: "Poster Session · JTRP",
    event: "JTRP Annual Poster Session 2025",
    conference: "Indiana Government Center South",
    location: "Indianapolis, IN",
    caption: "Presenting research at the JTRP Annual Poster Session 2025 on assessing the interstate coverage of commercial trucks capable of providing roadway imagery via on-vehicle dash cameras.",
    people: [
      "Rahul Sakhare (Purdue University)"
    ],
    image: "assets/img/gallery/2025_02_19_JTRP_Poster_Session.JPG",
    link: "https://doi.org/10.1109/ACCESS.2024.3503368",
    linkLabel: "Related IEEE Access Paper (DOI) ↗",
    highlight: true
  },
  {
    id: "idot-stakeholder-2025",
    year: 2025,
    date: "February 18, 2025",
    timeRoom: "February 18, 2025 · Illinois Department of Transportation",
    category: "workshop",
    badge: "Stakeholder Meeting · IDOT",
    event: "Illinois DOT Stakeholder Meeting",
    conference: null,
    location: "Springfield, IL",
    caption: "Stakeholder meeting with the Illinois Department of Transportation (IDOT) in Springfield, IL on connected vehicle data and commercial truck dash-cam roadway applications.",
    people: [
      "Rahul Sakhare (Purdue University)",
      "Purdue JTRP & IDOT Stakeholders"
    ],
    photos: [
      {
        src: "assets/img/gallery/2025_02_18_IL_ILDOT_1.jpg",
        caption: "Roundtable discussion with Illinois DOT (IDOT) stakeholders reviewing nationwide commercial truck dash-camera coverage."
      },
      {
        src: "assets/img/gallery/2025_02_18_IL_ILDOT_2.jpg",
        caption: "Walking through interstate connected vehicle speed profile heatmaps with Illinois DOT participants."
      },
      {
        src: "assets/img/gallery/2025_02_18_IL_ILDOT_3.jpg",
        caption: "Presenting research updates alongside technical poster displays during the stakeholder session in Springfield, IL."
      },
      {
        src: "assets/img/gallery/2025_02_18_IL_ILDOT_4.jpg",
        caption: "Purdue JTRP and stakeholder group photo in the Illinois DOT lobby beside the vintage Illinois Division of Highways truck."
      },
      {
        src: "assets/img/gallery/2025_02_18_IL_ILDOT_5.jpg",
        caption: "Full-room stakeholder roundtable discussion at the Illinois Department of Transportation headquarters."
      }
    ],
    link: null,
    highlight: true
  }
];

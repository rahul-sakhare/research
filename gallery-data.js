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
//   caption     : Full session summary displayed inside the Lightbox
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
    caption: "Electric & Connected Vehicles track session (moderated by George McCue, INDOT) featuring talks on 'Signal Performance in Practice' for quarterly business reviews (Christopher Gartner & Matt Sagstetter) and 'Systemwide Granular Segment Level Traffic Mobility and Safety Performance Metrics Using Connected Vehicle Data' at 0.1-mile resolution (Rahul Sakhare & Taylor Ruble).",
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
        caption: "Session overview and discussion with attendees on translating connected vehicle big data into signalized corridor reviews and 0.1-mile systemwide mobility and safety performance metrics."
      },
      {
        src: "assets/img/gallery/2026_03_18_Road_School_Presentation_CV3.JPG",
        caption: "Presenters at the podium addressing questions from attendees (left to right: Christopher Gartner, Taylor Ruble, Rahul Sakhare, and Matt Sagstetter; moderated by George McCue, INDOT)."
      }
    ],
    link: "https://docs.lib.purdue.edu/roadschool/2026/",
    linkLabel: "Purdue e-Pubs Archive ↗",
    highlight: true
  }
];

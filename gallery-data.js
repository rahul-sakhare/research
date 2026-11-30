// ==========================================================================
// VISUAL CHRONICLE DATA STORE — Rahul Sakhare, Ph.D., P.E.
// ==========================================================================
// Each object in window.GALLERY represents an event, presentation, workshop,
// or milestone. When an event has multiple photographs, define them inside
// `photos: [...]` so the event renders as a line-stacked album card that
// expands into a swipeable lightbox gallery.
//
// Supported per-entry fields:
//   id        : Unique slug string
//   year      : Numeric year (e.g., 2026, 2025, ...)
//   date      : Display date string (e.g., "March 18, 2026")
//   category  : "podium" | "poster" | "workshop" | "awards" | "field"
//   badge     : Short label badge shown on card (e.g., "Session 131 · Podium")
//   event     : Event or presentation title
//   location  : Venue, City, State
//   caption   : Summary description for the event card
//   people    : Optional array of people / co-presenters
//   photos    : Array of { src, caption? } objects (or path strings) for a stacked album
//   image     : Single photo path (supported fallback when `photos` is omitted)
//   link      : Optional program/paper URL (null if none)
//   linkLabel : Optional custom label text for `link`
//   highlight : true = shown in key highlights; false = revealed under "+ Discover More"
// ==========================================================================

window.GALLERY = [
  {
    id: "road-school-2026-cv-uses",
    year: 2026,
    date: "March 18, 2026 · 9:00–9:50 AM",
    category: "podium",
    badge: "Session 131 · Podium",
    event: "112th Purdue Road School — Real World Uses of Connected Vehicle Data",
    location: "Stewart Center 214 CD · West Lafayette, IN",
    caption: "Electric & Connected Vehicles track session (moderated by George McCue, INDOT) featuring talks on 'Signal Performance in Practice' for quarterly business reviews (Gartner & Sagstetter) and 'Systemwide Granular Segment Level Traffic Mobility and Safety Performance Metrics Using Connected Vehicle Data' at 0.1-mile resolution (Sakhare & Ruble).",
    people: [
      "Taylor Ruble (INDOT)",
      "Christopher Gartner (Purdue University)",
      "Dr. Rahul Sakhare (Purdue University)",
      "Matt Sagstetter (INDOT)"
    ],
    photos: [
      {
        src: "assets/img/gallery/2026_03_18_Road_School_Presentation_CV.JPG",
        caption: "Left to right: Taylor Ruble (INDOT), Christopher Gartner (Purdue University), Dr. Rahul Sakhare (Purdue University), and Matt Sagstetter (INDOT) during Session 131 ('Real World Uses of Connected Vehicle Data') in Stewart Center Room 214 CD."
      },
      {
        src: "assets/img/gallery/2026_03_18_Road_School_Presentation_CV2.JPG",
        caption: "Room view during Session 131 discussion on translating connected vehicle big data into signalized corridor reviews and 0.1-mile systemwide mobility and safety performance metrics."
      },
      {
        src: "assets/img/gallery/2026_03_18_Road_School_Presentation_CV3.JPG",
        caption: "Presenters at the podium addressing questions from attendees (left to right: Christopher Gartner, Taylor Ruble, Dr. Rahul Sakhare, and Matt Sagstetter; moderated by George McCue, INDOT)."
      }
    ],
    link: "https://docs.lib.purdue.edu/roadschool/2026/",
    linkLabel: "Purdue e-Pubs Archive ↗",
    highlight: true
  }
];

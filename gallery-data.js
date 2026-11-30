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
//   badge     : Short label badge shown on card (e.g., "Podium Presentation")
//   event     : Event or presentation title
//   location  : City, State or Venue
//   caption   : Summary description for the event card
//   people    : Optional array of people / co-presenters
//   photos    : Array of { src, caption? } objects (or path strings) for a stacked album
//   image     : Single photo path (supported fallback when `photos` is omitted)
//   link      : Optional program/paper URL (null if none)
//   highlight : true = shown in key highlights; false = revealed under "+ Discover More"
// ==========================================================================

window.GALLERY = [
  {
    id: "road-school-2026-cv-uses",
    year: 2026,
    date: "March 18, 2026",
    category: "podium",
    badge: "Podium Presentation",
    event: "112th Purdue Road School: Real World Uses of Connected Vehicle Data",
    location: "West Lafayette, IN",
    caption: "Road School presentation sharing practical transportation operations applications of connected vehicle data with INDOT and Purdue colleagues.",
    people: [
      "Taylor Ruble (INDOT)",
      "Christopher Gartner (Purdue)",
      "Dr. Rahul Sakhare (Purdue)",
      "Matt Sagstetter (INDOT)"
    ],
    photos: [
      {
        src: "assets/img/gallery/2026_03_18_Road_School_Presentation_CV.JPG",
        caption: "Left to right: Taylor Ruble (INDOT), Christopher Gartner (Purdue), Dr. Rahul Sakhare (Purdue), and Matt Sagstetter (INDOT) during the Road School presentation on 'Real World Uses of Connected Vehicle Data.'"
      },
      {
        src: "assets/img/gallery/2026_03_18_Road_School_Presentation_CV2.JPG",
        caption: "Session overview and discussion with attendees during the Road School presentation on real-world connected vehicle data applications."
      },
      {
        src: "assets/img/gallery/2026_03_18_Road_School_Presentation_CV3.JPG",
        caption: "Speakers at the podium addressing questions from the audience (left to right: Christopher Gartner, Taylor Ruble, Dr. Rahul Sakhare, and Matt Sagstetter)."
      }
    ],
    link: null,
    highlight: true
  }
];

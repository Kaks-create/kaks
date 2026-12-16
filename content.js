/* ==========================================================
   CONTENT FILE: edit this file to change the website's words
   and projects. You never need to touch index.html.
   ========================================================== */

const SITE = {
  name: "Evans Kakai",
  title: "Graphic Designer",
  intro:
    "Ideas are meant to move from the mind, to be seen by all and that is what we offer. From birthday posts, social media posters and campaign flyers. You think, we Kreate.",
  contactInvite:
    "Have an event, birthday or campaign coming up? Let's create something that gets people talking.",
  whatsappNumber: "254790910475", // country code + number, no + or spaces
  whatsappMessage: "Hello Evans, I'd like to discuss a design project.",
  imageFolder: "images/"
};

/* SERVICES: names only. Add or remove lines freely. */
const SERVICES = [
  "Social Media Posters",
  "Birthday Posters",
  "Campaign Posters",
  "Event Posters"
];

/* CATEGORIES (optional, leave empty for now)
   Filter buttons other than "All" only appear for a category that has at
   least one project using it, so visitors never land on an empty section.
   When you have finished posters for a new category, add its name here and
   add  category: "Name"  to those projects. The button appears by itself. */
const CATEGORIES = [
  // "Event Posters",
  // "Social Media",
  // "Birthday Posters",
  // "Campaign Posters"
];

/* PROJECTS
   Every project shows in the "All" gallery with its label.
   To ADD a project: copy one line, change the details, save the image
   in the images folder with the same filename.
   To REMOVE a project: delete its line.
   To EDIT a project: change its line.
   featured: true  -> shows in the hero instead (use on exactly two projects). */
const PROJECTS = [
  // Featured (hero)
  { file: "event-poster-featured.jpg",  label: "Event Poster",      featured: true },
  { file: "social-media-featured.jpg",  label: "Social Media Post", featured: true },

  // Gallery (8)
  { file: "event-poster-youth-summit.jpg",         label: "Youth Summit 2026" },
  { file: "event-poster-charity-gala.jpg",         label: "Charity Gala Evening" },
  { file: "social-media-weekend-sale.jpg",         label: "Weekend Sale Announcement" },
  { file: "social-media-new-menu.jpg",             label: "New Menu Alert" },
  { file: "birthday-poster-sweet-sixteen.jpg",     label: "Sweet Sixteen Celebration" },
  { file: "birthday-poster-30th-bash.jpg",         label: "30th Birthday Bash" },
  { file: "campaign-poster-clean-water.jpg",       label: "Clean Water Awareness" },
  { file: "campaign-poster-vote-responsibly.jpg",  label: "Vote Responsibly" }
];

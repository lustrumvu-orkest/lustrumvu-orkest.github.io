/* ============================================================
   EDIT HERE: this is the only file you need to change for dates.
   ============================================================ */

/* The countdown always aims at the first event in this list that
   hasn't happened yet. To change it, edit a date or add a line.
   Format: "YYYY-MM-DDTHH:MM:SS+01:00" (+01:00 in winter, +02:00 in summer) */
const EVENTS = [
  { name: "Nieuwjaarskado", label: "Het lustrum begint over", date: "2027-01-01T00:00:00+01:00" },
  // { name: "Eerste concert", label: "Het eerste concert begint over", date: "2027-03-20T20:00:00+01:00" },
  // { name: "Amsterdam concert", label: "Het eerste concert begint over", date: "2027-03-20T20:00:00+01:00" },
  // { name: "Gala", label: "Het lustrumgala begint over", date: "2027-06-12T20:00:00+02:00" },
];

/* Shown when every event in the list is over */
const ALL_DONE_LABEL = "Feest!";

/* When the New Year's present can be opened */
const PRESENT_DATE = "2027-01-01T00:00:00+01:00";

/* Testing: add ?open to the URL to open the present early,
   and ?theme=zomer to see the summer theme. */

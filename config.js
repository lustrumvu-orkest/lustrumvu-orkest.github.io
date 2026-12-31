/* ============================================================
   EDIT HERE: this is the only file you need to change for dates.
   ============================================================ */

/* The countdown always aims at the first event in this list that
   hasn't happened yet. To change it, edit a date or add a line.
   Format: "YYYY-MM-DDTHH:MM:SS+01:00" (+01:00 in winter, +02:00 in summer) */
const EVENTS = [
   { 
      name: "Nieuwjaarskado", 
      label: "Het lustrum begint over", 
      date: "2027-01-01T00:00:00+01:00" },
   { 
      name: "Nieuwjaarsborrel", 
      label: "De nieuwjaarsborrel is over", 
      date: "2027-01-06T22:30:00+01:00" },
   { 
      name: 
      "Nieuwjaarsdiner", 
      label: "Het nieuwjaarsdiner is over", 
      date: "2027-01-16T19:00:00+01:00" },
   { 
      name: "Concert Leiden", 
      label: "Het concert in Leiden is over", 
      date: "2027-02-01T20:00:00+01:00" },
   { 
      name: "Concert Amsterdam", 
      label: "Het concert in Amsterdam is over", 
      date: "2027-02-03T20:00:00+01:00" },
   { 
      name: "Lustrumgala", 
      label: "Het lustrumgala is over", 
      date: "2027-05-15T20:00:00+01:00" },
   { 
      name: "Tournee", 
      label: "De tournee begint over", 
      date: "2027-07-05T20:00:00+01:00", 
      end: "2027-07-15T00:00:00+01:00" },
];

/* Instagram */
const INSTAGRAM_URL = "https://www.instagram.com/lustrumvuorkest";   // vervang door het echte account
const INSTAGRAM_POSTS = [
  "https://www.instagram.com/p/Dgcw4mLCDPA/"
];

/* Shown when every event in the list is over */
const ALL_DONE_LABEL = "Feest!";
const ONGOING_LABEL = "Het is nu bezig!";

/* When the New Year's present can be opened */
const PRESENT_DATE = "2027-01-01T00:00:00+01:00";

const KAART_HTML = `
  <h2>Gelukkig nieuwjaar, <br> VU-Orkest!</h2>
  <p>Ons lustrumjaar is begonnen. Dit jaar bestaan we <b>65 jaar</b>!
We kijken er enorm naar uit om er een groot feest van te maken.</p>
  <p>Op <b>15 mei is ons lustrumgala</b>, dat had je natuurlijk al in de agenda staan. 
  Nu mogen we bekendmaken dat dit zal plaatsvinden bij <b>Pllek in Amsterdam</b>!
  We hopen jullie daar te zien. </p>
  <p class="slogan">Feest!</p>
  <p>The Lustrumcommissie</p>
`;
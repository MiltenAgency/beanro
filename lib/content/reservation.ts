/** Reservation page and its booking form. */

export const reservationHero = {
  label: "Reserve",
  heading: "Book a table",
  body: "Tatami tables seat up to four for 75 minutes. For a group tasting, choose a teahouse and tell us in the notes.",
  notes: [
    { title: "Walk-ins welcome", body: "Counter seats are never booked. Reservations are only for tatami tables." },
    { title: "Running late?", body: "We hold tables for 15 minutes. Call the teahouse and we will do what we can." },
    { title: "Changing plans", body: "Reply to your confirmation email to move or cancel. No fee." },
  ],
};

export const bookingForm = {
  heading: "Your details",
  submitLabel: "Request booking",
  fields: {
    name: "Full name",
    email: "Email",
    phone: "Phone (optional)",
    location: "Teahouse",
    locationPlaceholder: "Choose a teahouse",
    date: "Date",
    time: "Time",
    guests: "Guests",
    message: "Notes (optional)",
    messagePlaceholder: "Tasting for a group, allergies, a birthday...",
  },
  locations: ["Kyoto, Higashiyama", "Los Angeles, Venice", "New York, SoHo"],
  guests: ["1", "2", "3", "4"],
  successHeading: "Booking requested",
  successMessage: "We will confirm your table by email within a few hours.",
};

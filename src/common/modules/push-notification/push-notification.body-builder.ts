export function createBookingPushBody(data: { date: string; time: string }) {
  return {
    title: "Booking Confirmed",
    body: `Your booking is confirmed for ${data.date} at ${data.time}.`,
  };
}

export function createReminderPushBody(data: { date: string; time: string }) {
  return {
    title: "Booking Reminder",
    body: `Reminder: You have a booking on ${data.date} at ${data.time}.`,
  };
}

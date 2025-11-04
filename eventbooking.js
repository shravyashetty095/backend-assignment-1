const express = require('express');
const app = express();

app.use(express.json()); 


let events = [
  {
    title: "hackathon",
    desc: "fun event",
    capacity: 50,
    date: new Date("2023-09-15"),
  },
  {
    title: "Grid",
    desc: "fun event",
    capacity: 70,
    date: new Date("2023-09-16"),
  },
  {
    title: "tic tack toe",
    desc: "fun event",
    capacity: 30,
    date: new Date("2023-09-17"),
  },
];


app.get('/events', (req, res) => {
  res.status(200).json(events);
});


app.post('/events/add', (req, res) => {
  const { title, 
    desc, 
    capacity, 
    date } = req.body;

  if (!title || !desc || !capacity || !date) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newEvent = { title, 
    desc, 
    capacity, 
    date: new Date(date) };
  events.push(newEvent);

  res.status(201).json({
    success: true,
    message: "Event added successfully",
    data: newEvent,
  });
});


app.delete('/delete', (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required to delete an event" });
  }

  const filteredEvents = events.filter(event => event.title !== title);
  if (filteredEvents.length === events.length) {
    return res.status(404).json({ message: "Event not found" });
  }

  events = filteredEvents;
  console.log("Updated Events:", events);
  res.status(200).json({ success: true, message: "Event deleted successfully" });
});


app.put('/put', (req, res) => {
  const updatedEvent = req.body;

  if (!updatedEvent.title) {
    return res.status(400).json({ message: "Event title is required to update" });
  }

  const findIndex = events.findIndex(event => event.title === updatedEvent.title);
  if (findIndex === -1) {
    return res.status(404).json({ message: "Event not found" });
  }

  events[findIndex] = updatedEvent;
  console.log("Updated Events:", events);

  res.status(200).json({
    success: true,
    message: "Event updated successfully",
    data: updatedEvent,
  });
});


let bookings = [
  { id: 1, 
    name: "deepthi", 
    email: "deepthi@gmail.com", 
    eventTitle: "hackathon" },

  { id: 2, 
    name: "shravya", 
    email: "shravya@gmail.com", 
    eventTitle: "treasurehunt" },
];


app.get('/api/bookings', (req, res) => {
  res.status(200).json(bookings);
});


app.post('/api/bookings', (req, res) => {
  const { name, email, eventTitle } = req.body;

  if (!name || !email || !eventTitle) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newBooking = {
    id: bookings.length + 1,
    name,
    email,
    eventTitle,
  };

  bookings.push(newBooking);
  res.status(201).json({
    success: true,
    message: "Booking created successfully",
    data: newBooking,
  });
});


app.get('/api/bookings/:id', (req, res) => {
  const bookingId = parseInt(req.params.id);
  const booking = bookings.find(b => b.id === bookingId);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  res.status(200).json({
    success: true,
    data: booking,
  });
});


app.put('/api/bookings/:id', (req, res) => {
  const bookingId = parseInt(req.params.id);
  const { name, email, eventTitle } = req.body;

  const bookingIndex = bookings.findIndex(b => b.id === bookingId);
  if (bookingIndex === -1) {
    return res.status(404).json({ message: "Booking not found" });
  }

  bookings[bookingIndex] = {
    id: bookingId,
    name,
    email,
    eventTitle,
  };

  res.status(200).json({
    success: true,
    message: "Booking updated successfully",
    data: bookings[bookingIndex],
  });
});


app.delete('/api/bookings/:id', (req, res) => {
  const bookingId = parseInt(req.params.id);
  const bookingIndex = bookings.findIndex(b => b.id === bookingId);

  if (bookingIndex === -1) {
    return res.status(404).json({ message: "Booking not found" });
  }

  bookings.splice(bookingIndex, 1);
  res.status(200).json({
    success: true,
    message: "Booking deleted successfully",
  });
});


app.get('/', (req, res) => {
  res.send('Synergia Event Booking API is running');
});

// Server start
app.listen(3000, () => {
  console.log('✅ Synergia Event Booking API running on http://localhost:3000');
});

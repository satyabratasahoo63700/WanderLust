const Booking = require("../models/booking.js");
const Review = require("../models/review.js");

async function updateUserBadges(userId) {
  const user = await require("../models/user.js").findById(userId);
  if (!user) return;

  const bookingCount = await Booking.countDocuments({ guest: userId });
  const reviewCount = await Review.countDocuments({ author: userId });

  const newBadges = [];

  if (bookingCount >= 1) newBadges.push('First Booking');
  if (bookingCount >= 5) newBadges.push('5 Bookings');
  if (bookingCount >= 10) newBadges.push('10 Bookings');
  if (reviewCount >= 5) newBadges.push('Reviewer');
  // Add more logic as needed

  // To avoid duplicates, we can set the badges
  user.badges = [...new Set(newBadges)]; // Remove duplicates
  await user.save();
}

module.exports = { updateUserBadges };
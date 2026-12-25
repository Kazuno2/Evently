
const eventContent = {
  1: {
    title: "Summer Music Festival",
    category: "Music & Entertainment",
    description:
      "Enjoy an unforgettable evening of live music, exciting performances, and great memories with friends.",
  },
  2: {
    title: "Creative Photography Workshop",
    category: "Arts & Creativity",
    description:
      "Explore photography techniques, learn composition, and develop your creative eye with fellow photography enthusiasts.",
  },
  3: {
    title: "Technology & Innovation Summit",
    category: "Technology",
    description:
      "Discover emerging technologies, exchange ideas, and connect with people shaping the future of innovation.",
  },
  4: {
    title: "Community Charity Day",
    category: "Community",
    description:
      "Come together to support meaningful causes, volunteer, and make a positive difference in the community.",
  },
  5: {
    title: "Food and Culture Festival",
    category: "Food & Culture",
    description:
      "Experience delicious food, cultural traditions, and exciting activities celebrating different communities.",
  },
  6: {
    title: "Entrepreneurship Meetup",
    category: "Business",
    description:
      "Meet aspiring entrepreneurs, share business ideas, and learn from people building their own ventures.",
  },
  7: {
    title: "Outdoor Fitness Challenge",
    category: "Sports & Fitness",
    description:
      "Get active, challenge yourself, and enjoy a fun day of fitness activities with other participants.",
  },
  8: {
    title: "Digital Design Exhibition",
    category: "Arts & Technology",
    description:
      "Explore creative digital artwork, inspiring designs, and innovative projects from emerging creators.",
  },
};

export function getEventContent(id) {
  return (
    eventContent[id] || {
      title: "Community Experience",
      category: "Community Event",
      description:
        "Discover an exciting experience and connect with people in your community.",
    }
  );
}

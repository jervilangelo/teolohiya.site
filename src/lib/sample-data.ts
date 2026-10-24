export type Book = {
  id: string; title: string; author: string; price: number;
  condition: "New" | "Like New" | "Very Good" | "Good" | "Acceptable" | "Heavily Used";
  city: string; color: string;
};

export const CATEGORIES = [
  "Reformed Theology", "Puritan Literature", "Systematic Theology",
  "Biblical Commentaries", "Church History", "Apologetics",
  "Devotional Literature", "All 15 categories",
];

export const SAMPLE_BOOKS: Book[] = [
  { id: "1", title: "The Mortification of Sin", author: "John Owen", price: 350, condition: "Very Good", city: "Quezon City", color: "#6B2D2A" },
  { id: "2", title: "The Pilgrim's Progress", author: "John Bunyan", price: 180, condition: "Good", city: "Cebu City", color: "#1F2F4A" },
  { id: "3", title: "Systematic Theology", author: "Louis Berkhof", price: 650, condition: "Like New", city: "Makati", color: "#2F4B3C" },
  { id: "4", title: "Knowing God", author: "J. I. Packer", price: 220, condition: "Good", city: "Davao City", color: "#8A6A2F" },
  { id: "5", title: "Mere Christianity", author: "C. S. Lewis", price: 150, condition: "Acceptable", city: "Iloilo City", color: "#4A4F2A" },
  { id: "6", title: "Institutes of the Christian Religion", author: "John Calvin", price: 900, condition: "Very Good", city: "Baguio", color: "#24221E" },
  { id: "7", title: "Lectures to My Students", author: "C. H. Spurgeon", price: 280, condition: "Good", city: "Pasig", color: "#7A5A3A" },
  { id: "8", title: "The Godly Man's Picture", author: "Thomas Watson", price: 240, condition: "Like New", city: "Cagayan de Oro", color: "#3A4A5A" },
];
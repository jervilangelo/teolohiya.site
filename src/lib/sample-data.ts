export type Condition = "New" | "Like New" | "Very Good" | "Good" | "Acceptable" | "Heavily Used";
export type Transaction = "Meetup" | "Online Transaction" | "Both";

export type Seller = { id: string; name: string; city: string; province: string };
export type Book = {
  id: string; title: string; author: string; price: number; condition: Condition;
  city: string; province: string; category: string; transaction: Transaction;
  notes: string; sellerId: string; color: string; posted: string;
};

export const CONDITIONS: Condition[] = ["New", "Like New", "Very Good", "Good", "Acceptable", "Heavily Used"];
export const TRANSACTIONS: Transaction[] = ["Meetup", "Online Transaction", "Both"];

export const ALL_CATEGORIES = [
  "Reformed Theology", "Puritan Literature", "Systematic Theology", "Biblical Theology",
  "Biblical Commentaries", "Church History", "Christian Biography", "Apologetics",
  "Biblical Languages", "Devotional Literature", "Sermons and Collected Works",
  "Christian Living", "Biblical Studies", "Church Ministry and Pastoral Theology",
  "Other Christian Books",
];

export const CATEGORIES = [
  "Reformed Theology", "Puritan Literature", "Systematic Theology",
  "Biblical Commentaries", "Church History", "Apologetics",
  "Devotional Literature", "All 15 categories",
];

export const SELLERS: Seller[] = [
  { id: "s1", name: "Jherwin Baxter", city: "Quezon City", province: "Metro Manila" },
  { id: "s2", name: "Angelo Calvin", city: "Cebu City", province: "Cebu" },
  { id: "s3", name: "John Paul Bonhoeffer", city: "Makati", province: "Metro Manila" },
  { id: "s4", name: "Abbey Vos", city: "Davao City", province: "Davao del Sur" },
  { id: "s5", name: "Joshua Piper", city: "Iloilo City", province: "Iloilo" },
  { id: "s6", name: "Elbert Washer", city: "Baguio", province: "Benguet" },
  { id: "s7", name: "Wince Jay Whitefield", city: "Pasig", province: "Metro Manila" },
];

export const SAMPLE_BOOKS: Book[] = [
  { id: "1", title: "The Mortification of Sin", author: "John Owen", price: 350, condition: "Very Good", city: "Quezon City", province: "Metro Manila", category: "Puritan Literature", transaction: "Both", notes: "Light shelf wear. No highlighting.", sellerId: "s1", color: "#6B2D2A", posted: "2026-10-20" },
  { id: "2", title: "The Pilgrim's Progress", author: "John Bunyan", price: 180, condition: "Good", city: "Cebu City", province: "Cebu", category: "Puritan Literature", transaction: "Meetup", notes: "Spine slightly creased.", sellerId: "s2", color: "#1F2F4A", posted: "2026-10-19" },
  { id: "3", title: "Systematic Theology", author: "Louis Berkhof", price: 650, condition: "Like New", city: "Makati", province: "Metro Manila", category: "Systematic Theology", transaction: "Both", notes: "Read once.", sellerId: "s3", color: "#2F4B3C", posted: "2026-10-18" },
  { id: "4", title: "Knowing God", author: "J. I. Packer", price: 220, condition: "Good", city: "Davao City", province: "Davao del Sur", category: "Christian Living", transaction: "Online Transaction", notes: "Some underlining in pencil.", sellerId: "s4", color: "#8A6A2F", posted: "2026-10-17" },
  { id: "5", title: "Mere Christianity", author: "C. S. Lewis", price: 150, condition: "Acceptable", city: "Iloilo City", province: "Iloilo", category: "Apologetics", transaction: "Meetup", notes: "Worn cover, clean pages.", sellerId: "s5", color: "#4A4F2A", posted: "2026-10-15" },
  { id: "6", title: "Institutes of the Christian Religion", author: "John Calvin", price: 900, condition: "Very Good", city: "Baguio", province: "Benguet", category: "Reformed Theology", transaction: "Both", notes: "Two-volume set.", sellerId: "s6", color: "#24221E", posted: "2026-10-14" },
  { id: "7", title: "Lectures to My Students", author: "C. H. Spurgeon", price: 280, condition: "Good", city: "Pasig", province: "Metro Manila", category: "Church Ministry and Pastoral Theology", transaction: "Both", notes: "", sellerId: "s7", color: "#7A5A3A", posted: "2026-10-12" },
  { id: "8", title: "The Godly Man's Picture", author: "Thomas Watson", price: 240, condition: "Like New", city: "Cagayan de Oro", province: "Misamis Oriental", category: "Puritan Literature", transaction: "Online Transaction", notes: "", sellerId: "s1", color: "#3A4A5A", posted: "2026-10-10" },
];
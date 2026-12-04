const editions = {
  "1": ["owen", "Common Weal Press, Classic edition", "https://commonwealpress.org/library/john-owen/the-mortification-of-sin/"],
  "2": ["bunyan", "Penguin Classics, 2009 paperback", "https://www.penguinrandomhouse.com/books/304494/the-pilgrims-progress-by-john-bunyan/9780141439716/"],
  "3": ["berkhof", "Eerdmans, 2018 paperback", "https://www.eerdmans.com/9780802876324/systematic-theology/"],
  "4": ["packer", "InterVarsity Press, 50th Anniversary Edition", "https://www.ivpress.com/knowing-god"],
  "5": ["lewis", "HarperCollins, C. S. Lewis Signature Classic", "https://openlibrary.org/isbn/9780007461219"],
  "6": ["calvin", "Westminster John Knox Press, volume 2", "https://openlibrary.org/isbn/9780664220280"],
  "7": ["spurgeon", "Sheldon & Co., 1875 · title page", "https://archive.org/details/lecturestomystud00spurrich"],
  "8": ["watson", "Banner of Truth, Puritan Paperbacks", "https://store.ligonier.org/products/the-godly-mans-picture"],
} as const;

export function editionFor(id: string) {
  const edition = editions[id as keyof typeof editions];
  if (!edition) return undefined;
  const [file, label, source] = edition;
  return { path: "/covers/" + file + ".webp", label, source };
}

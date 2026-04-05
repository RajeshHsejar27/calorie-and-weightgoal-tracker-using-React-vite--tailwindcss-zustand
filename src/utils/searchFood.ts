export function findBestMatch(foodName: string, database: any[]) {
  const query = foodName.toLowerCase().trim();

  // 1. Exact match
  let match = database.find(
    (item) => item.name.toLowerCase() === query
  );
  if (match) return match;

  // 2. Includes match
  match = database.find((item) =>
    item.name.toLowerCase().includes(query)
  );
  if (match) return match;

  // 3. Reverse includes (user typed partial)
  match = database.find((item) =>
    query.includes(item.name.toLowerCase())
  );
  if (match) return match;

  return null;
}
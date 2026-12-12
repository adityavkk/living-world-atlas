// Keep map callouts brief. Full names remain available in the place list and journal.
export function landmarkCaption(title, limit) {
  const name = title.split(/ & | \(| – |, /)[0];
  if (name.length <= limit) return name;
  if (name.startsWith('Mont-Saint-Michel ')) return 'Mont-Saint-Michel Abbey';
  if (name.startsWith('Lascaux ')) return 'Lascaux Caves';
  const words = name.split(' ');
  while (words.length > 1 && words.join(' ').length > limit) words.pop();
  while (words.length > 1 && /^(of|the|and|at|de|del|in)$/i.test(words.at(-1))) words.pop();
  return words.join(' ');
}

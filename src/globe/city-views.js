// These are camera destinations inside an existing illustration. Keep the
// journal entry and map pin on the parent site. Positions are scene units,
// not geographic coordinates or distances between real buildings.
const cities = [
  ['FR', 'Eiffel Tower', 'Paris', [
    ['chaillot', 'Palais de Chaillot', 'The curved wings frame the fountains of the Trocadéro across the Seine.',
      0,.044,-.63, .31,.45,.51],
    ['invalides', 'Les Invalides', 'Follow the tree-lined esplanade to the gilded dome above the courtyards.',
      .7455,.062,.346, -.55,.62,.457],
    ['etoile', 'Arc de Triomphe', 'Avenues radiate from the arch at the centre of Place Charles de Gaulle.',
      .492,.056,-1.105, 2.66,.55,.24]
  ]],
  ['US', 'Statue of Liberty', 'New York Harbor', [
    ['ellis', 'Ellis Island', 'Red brick and copper roofs mark the immigration station across the water from Liberty Island.',
      .102,.025,-.269, .44,.48,.182],
    ['wtc', 'One World Trade Center', 'The glass tower narrows to a square crown above Lower Manhattan.',
      .854,.185,-.589, -.87,.29,.715],
    ['brooklyn', 'Brooklyn Bridge', 'Suspension cables sweep between the stone towers over the East River.',
      1.335,.083,-.548, 1.07,.51,.51]
  ]],
  ['PT', 'Ribeira Waterfront', 'Porto', [
    ['pilar', 'Serra do Pilar Monastery', 'The round church overlooks the bridge from the high bank in Vila Nova de Gaia.',
      .268,.19,-.218, 2.39,.35,.417]
  ]],
  ['IN', 'Taj Mahal', 'Agra', [
    ['agra-fort', 'Agra Fort', 'Red sandstone ramparts and pale pavilions line the Yamuna in this composite view.',
      -.44,.074,-.23, .31,.41,.49]
  ]]
];

export function cityViews(iso, landmark) {
  const city = cities.find(([code, name]) => code === iso && landmark.name.startsWith(name));
  if (!city) return [];
  return city[3].map(([id, name, text, x, y, z, yaw, pitch, distance]) =>
    ({ id, name, text, city: city[2], x, y, z, yaw, pitch, distance }));
}

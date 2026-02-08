textFieldRegex = (fieldName) => new RegExp(`${fieldName} *= *"(?<value>.+?)"`);

const regex = {
  mainTable: /\ndata:extend\s*\(\s*{\n.+\n}\)/s,
  items: /  {.+?\n  }/sg,
  hidden: /hidden\s*=\s*(?<value>.+?),/,
  icon: /icon\s*=\s*".+\/(?<value>.+?)"/,
  name: textFieldRegex('name'),
  subgroup: textFieldRegex('subgroup'),
  order: textFieldRegex('order'),
}

const parseItem = (item) => {
  const name = item.match(regex.name).groups.value;
  const hidden = item.match(regex.hidden)?.groups.value === 'true';
  if (hidden && name !== 'rocket-part') return null;
  const icon = item.match(regex.icon).groups.value;
  const subgroup = item.match(regex.subgroup).groups.value;
  const order = item.match(regex.order)?.groups.value ?? '';
  return {
    id: name,
    icon: icon,
    subgroup: subgroup,
    order: order
  }
}

const parseItemsFile = (content) => {
  const mainTable = content.match(regex.mainTable)[0];
  const items = mainTable.match(regex.items);
  return items.map(parseItem).filter(Boolean);
}

const fs = require('fs');

const items = fs.readFileSync('./factorio-parser/source/item.lua', 'utf8');
const fluids = fs.readFileSync('./factorio-parser/source/fluid.lua', 'utf8');
const json = [...parseItemsFile(items), ...parseItemsFile(fluids)];

fs.writeFileSync('./factorio-parser/output/factorio-items.json', JSON.stringify(json, null, 4));
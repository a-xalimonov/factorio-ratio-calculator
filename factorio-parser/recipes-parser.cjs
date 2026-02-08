textFieldRegex = (fieldName) => new RegExp(`${fieldName}\\s*=\\s*"(?<value>.+?)"`);
numberFieldRegex = (fieldName) => new RegExp(`${fieldName}\\s*=\\s*(?<value>[\\d.]+)`);

const regex = {
  mainTable: /\({\n.+\n}\)/s,
  recipes: /  {.+?\n  }/sg,
  name: textFieldRegex('name'),
  category: textFieldRegex('category'),
  energyRequired: numberFieldRegex('energy_required'),
  amount: numberFieldRegex('amount'),
  probability: numberFieldRegex('probability'),
  ingredients: /ingredients\s*=\s*{\s*(?<value>{.+?})\s*}/s,
  results: /results\s*=\s*{\s*(?<value>{.+?})\s*}/s,
}

const parseRecipe = (recipe) => {
  const name = recipe.match(regex.name).groups.value;
  const category = recipe.match(regex.category)?.groups.value ?? 'crafting';
  const energyRequired = Number(recipe.match(regex.energyRequired)?.groups.value ?? 0.5);
  const ingredients = recipe.match(regex.ingredients).groups.value.split('},').map(parseItems);
  const results = recipe.match(regex.results).groups.value.split('},').map(parseItems);
  return {
    id: name,
    time: energyRequired,
    input: ingredients,
    output: results,
    category: category
  }
}

const parseItems = (item) => {  
  const name = item.match(regex.name).groups.value;
  const amount = Number(item.match(regex.amount).groups.value);
  const probability = Number(item.match(regex.probability)?.groups.value ?? 1);
  return { itemId: name, amount: amount * probability };
} 

const fs = require('fs');

const recipeLuaContent = fs.readFileSync('./factorio-parser/source/recipe.lua', 'utf8');
const mainTable = recipeLuaContent.match(regex.mainTable)[0];
const recipes = mainTable.match(regex.recipes);
const json = recipes.map(parseRecipe);

fs.writeFileSync('./factorio-parser/output/factorio-recipes.json', JSON.stringify(json, null, 4));
const LANGUAGES = ['ru'];
const REQUIRED_SECTIONS = ['item-name', 'fluid-name', 'entity-name', 'equipment-name'];

const getLocaleSection = (content, sectionName) => {
  const regexp = new RegExp(`\\[${sectionName}\\]\\n(?<value>.+?)\\n\\[`, 's');  
  return content.match(regexp)?.groups.value;
}

const parseFileContent = (content, sections) => {
  const entries = [];
  sections.forEach((section) => {
    const sectionContent  = getLocaleSection(content, section);
    const sectionEntries = sectionContent.split('\n').map((line) => line.split('='))
    entries.push(...sectionEntries);
  });
  return Object.fromEntries(entries);
}

const fs = require('fs');
LANGUAGES.forEach((lang) => {
  const fileContent = fs.readFileSync(`./factorio-parser/source/locale/${lang}/base.cfg`, 'utf8');
  const json = parseFileContent(fileContent, REQUIRED_SECTIONS);
  fs.writeFileSync(`./factorio-parser/output/localization-${lang}.json`, JSON.stringify(json, null, 4));
})

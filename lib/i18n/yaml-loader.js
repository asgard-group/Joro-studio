/* eslint-disable @typescript-eslint/no-require-imports */
// Chargeur webpack : transforme un fichier .yml en objet JavaScript au moment de la construction du site
// (les fichiers de traduction de locales/ sont donc relus à chaque modification en développement).
const YAML = require("yaml");

module.exports = function yamlLoader(source) {
  if (this.cacheable) this.cacheable();
  return `module.exports = ${JSON.stringify(YAML.parse(source) ?? {})};`;
};

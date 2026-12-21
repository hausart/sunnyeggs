/**
 * Sunny Eggs · Apps Script endpoint for the Receitas page.
 *
 * Sheet headers expected on row 1:
 * id | slug | thumbnail | category | title | description | content | prep | cook | serves
 *
 * Deploy as a Web app and set the resulting /exec URL as VITE_RECIPES_ENDPOINT.
 */
const SPREADSHEET_ID = 'COLE_AQUI_O_ID_DA_PLANILHA';
const SHEET_NAME = 'Receitas';

function doGet() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  const values = sheet.getDataRange().getDisplayValues();
  const [headers, ...rows] = values;
  const recipes = rows
    .filter((row) => row.some((cell) => cell !== ''))
    .map((row) => headers.reduce((recipe, header, index) => {
      recipe[header.trim()] = row[index] || '';
      return recipe;
    }, {}));

  return ContentService
    .createTextOutput(JSON.stringify({ recipes }))
    .setMimeType(ContentService.MimeType.JSON);
}

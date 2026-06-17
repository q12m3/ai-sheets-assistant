// ============================================================
//  AI Sheets Assistant — Google Apps Script + Gemini AI
//  GitHub: https://github.com/YOUR_USERNAME/ai-sheets-assistant
// ============================================================

const GEMINI_MODEL = 'gemini-1.5-flash';
const GEMINI_BASE  = 'https://generativelanguage.googleapis.com/v1beta/models/';

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🤖 AI Assistant')
    .addItem('💬 Open Chat Panel',    'showSidebar')
    .addSeparator()
    .addItem('📋 Summarize Selection', 'summarizeSelection')
    .addItem('📊 Analyze Sheet',       'analyzeSheet')
    .addItem('✨ Generate Formula',    'generateFormula')
    .addSeparator()
    .addItem('⚙️  Set API Key',        'setApiKey')
    .addToUi();
}

function showSidebar() {
  const html = HtmlService.createHtmlOutputFromFile('Sidebar')
    .setTitle('🤖 AI Assistant')
    .setWidth(380);
  SpreadsheetApp.getUi().showSidebar(html);
}

// ---------------------------------------------------------------------------
// API key management (stored securely in Script Properties)
// ---------------------------------------------------------------------------

function setApiKey() {
  const ui    = SpreadsheetApp.getUi();
  const result = ui.prompt(
    '⚙️ Gemini API Key',
    'Paste your Gemini API key (get it free at aistudio.google.com):',
    ui.ButtonSet.OK_CANCEL
  );
  if (result.getSelectedButton() === ui.Button.OK) {
    PropertiesService.getScriptProperties().setProperty('GEMINI_API_KEY', result.getResponseText().trim());
    ui.alert('✅ API key saved successfully!');
  }
}

function getApiKey() {
  const key = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!key) throw new Error('API key not set. Use menu → ⚙️ Set API Key first.');
  return key;
}

// ---------------------------------------------------------------------------
// Core Gemini call
// ---------------------------------------------------------------------------

function callGemini(prompt) {
  const url = `${GEMINI_BASE}${GEMINI_MODEL}:generateContent?key=${getApiKey()}`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
  };

  const response = UrlFetchApp.fetch(url, {
    method: 'POST',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  const json = JSON.parse(response.getContentText());

  if (json.error) throw new Error(json.error.message);
  if (!json.candidates?.[0]) throw new Error('Empty response from Gemini.');

  return json.candidates[0].content.parts[0].text.trim();
}

// ---------------------------------------------------------------------------
// Sheet data helpers
// ---------------------------------------------------------------------------

function getSheetSnapshot(maxRows = 60) {
  const sheet  = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const values = sheet.getDataRange().getValues().slice(0, maxRows);
  return values.map(row => row.join('\t')).join('\n');
}

function getSelectionText() {
  const values = SpreadsheetApp.getActiveRange().getValues();
  return values.flat().filter(v => v !== '').join(', ');
}

// ---------------------------------------------------------------------------
// Menu actions
// ---------------------------------------------------------------------------

function summarizeSelection() {
  const ui   = SpreadsheetApp.getUi();
  const text = getSelectionText();

  if (!text) {
    ui.alert('⚠️ No data', 'Please select cells with data first.', ui.ButtonSet.OK);
    return;
  }

  try {
    const summary = callGemini(
      `Summarize the following data concisely in 2-3 sentences:\n\n${text}`
    );
    ui.alert('📋 AI Summary', summary, ui.ButtonSet.OK);
  } catch (e) {
    ui.alert('❌ Error', e.message, ui.ButtonSet.OK);
  }
}

function analyzeSheet() {
  const ui   = SpreadsheetApp.getUi();
  const data = getSheetSnapshot();

  try {
    const analysis = callGemini(
      `You are a data analyst. Analyze this spreadsheet data and provide:
1. Brief overview of what the data contains
2. 2-3 key insights
3. One actionable recommendation

Data:
${data}`
    );
    ui.alert('📊 AI Analysis', analysis, ui.ButtonSet.OK);
  } catch (e) {
    ui.alert('❌ Error', e.message, ui.ButtonSet.OK);
  }
}

function generateFormula() {
  const ui     = SpreadsheetApp.getUi();
  const result = ui.prompt(
    '✨ Generate Formula',
    'Describe what you want to calculate (e.g. "sum of column B where column A equals Sales"):',
    ui.ButtonSet.OK_CANCEL
  );

  if (result.getSelectedButton() !== ui.Button.OK) return;

  const context = getSheetSnapshot(5);

  try {
    const formula = callGemini(
      `You are a Google Sheets expert. The user's spreadsheet has this data (first 5 rows):
${context}

Generate a Google Sheets formula for this task: "${result.getResponseText()}"

Reply with ONLY the formula (starting with =), no explanation.`
    );
    ui.alert('✨ Generated Formula', formula, ui.ButtonSet.OK);
  } catch (e) {
    ui.alert('❌ Error', e.message, ui.ButtonSet.OK);
  }
}

// ---------------------------------------------------------------------------
// Sidebar chat (called from Sidebar.html via google.script.run)
// ---------------------------------------------------------------------------

function chatWithSheet(userMessage) {
  const data = getSheetSnapshot();

  const prompt = `You are a helpful AI assistant embedded in Google Sheets.
The user's spreadsheet currently contains this data:

${data}

User question: ${userMessage}

Answer concisely and helpfully. If suggesting formulas, use Google Sheets syntax.`;

  return callGemini(prompt);
}

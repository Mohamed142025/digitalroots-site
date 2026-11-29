const COLUMNS = [
  "Timestamp", "Submission ID", "Full Name", "Company", "Email", "Phone",
  "Country", "Industry", "Company Size", "Interested Modules",
  "Requested Services", "Current System", "Business Challenge",
  "Contact Preference", "Preferred Language", "Notes", "Privacy Consent",
  "Submission Status"
];

function doPost(e) {
  try {
    const properties = PropertiesService.getScriptProperties();
    const expectedToken = properties.getProperty("DEMO_HOOK_TOKEN");
    const spreadsheetId = properties.getProperty("SPREADSHEET_ID");
    const sheetName = properties.getProperty("SHEET_NAME") || "Demo Requests";
    if (!expectedToken || !spreadsheetId) {
      return json({ success: false, error: "Storage is not configured." });
    }
    const request = JSON.parse(e.postData.contents);
    if (request.hookToken !== expectedToken) {
      return json({ success: false, error: "Unauthorized." });
    }
    const validated = validate(request);
    if (!validated.ok) return json({ success: false, error: validated.error });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const cache = CacheService.getScriptCache();
      const cacheKey = "submitted:" + request.submissionId;
      if (cache.get(cacheKey)) {
        return json({ success: true, submissionId: request.submissionId });
      }
      const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
      let sheet = spreadsheet.getSheetByName(sheetName);
      if (!sheet) sheet = spreadsheet.insertSheet(sheetName);
      if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
      const row = [
        safeCell(request.timestamp),
        safeCell(request.submissionId),
        safeCell(request.fullName),
        safeCell(request.company),
        safeCell(request.email),
        safeCell(request.phone),
        safeCell(request.country),
        safeCell(request.industry),
        safeCell(request.companySize),
        safeCell(request.modules.join(", ")),
        safeCell(request.services.join(", ")),
        safeCell(request.currentSystem),
        safeCell(request.challenge),
        safeCell(request.contactPreference),
        safeCell(request.preferredLanguage),
        safeCell(request.notes),
        "Yes",
        "Received"
      ];
      sheet.appendRow(row);
      cache.put(cacheKey, "1", 21600);
      notifyByEmail(properties.getProperty("NOTIFY_EMAIL"), request);
      return json({ success: true, submissionId: request.submissionId });
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    console.error("Demo request could not be stored: " + error.message);
    return json({ success: false, error: "Submission could not be stored." });
  }
}

function validate(request) {
  const fields = {
    fullName: 120, company: 160, email: 254, phone: 40, country: 80,
    industry: 100, companySize: 40, currentSystem: 160, challenge: 1200,
    contactPreference: 60, preferredLanguage: 40, notes: 1200,
    submissionId: 80, timestamp: 50
  };
  // The website form is short: only these values are mandatory.
  const required = ["fullName", "phone", "contactPreference", "preferredLanguage", "submissionId", "timestamp"];
  for (const key in fields) {
    const value = request[key] == null ? "" : String(request[key]).trim();
    if (required.indexOf(key) !== -1 && !value) {
      return { ok: false, error: "Required field is missing: " + key };
    }
    if (value.length > fields[key] || /[\u0000-\u001f\u007f]/.test(value)) {
      return { ok: false, error: "Invalid field: " + key };
    }
    request[key] = value;
  }
  if (request.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.email)) {
    return { ok: false, error: "Invalid email address." };
  }
  for (const key of ["modules", "services"]) {
    if (request[key] == null) request[key] = [];
    if (!Array.isArray(request[key]) || request[key].length > 14) {
      return { ok: false, error: "Invalid selections: " + key };
    }
    request[key] = request[key].map(function (value) {
      const text = String(value).trim();
      if (!text || text.length > 100 || /[\u0000-\u001f\u007f]/.test(text)) {
        throw new Error("Invalid selection: " + key);
      }
      return text;
    });
  }
  if (request.privacyConsent !== true) return { ok: false, error: "Privacy consent is required." };
  if (!/^[0-9a-f-]{36}$/i.test(request.submissionId)) return { ok: false, error: "Invalid submission reference." };
  return { ok: true };
}

// Email problems must never fail a submission that is already saved.
function notifyByEmail(recipient, request) {
  if (!recipient) return;
  try {
    const lines = [
      ["Name", request.fullName], ["Company", request.company],
      ["Email", request.email], ["Phone", request.phone],
      ["Country", request.country], ["Industry", request.industry],
      ["Company size", request.companySize],
      ["Modules", request.modules.join(", ")],
      ["Services", request.services.join(", ")],
      ["Current system", request.currentSystem],
      ["Challenge", request.challenge],
      ["Contact preference", request.contactPreference],
      ["Language", request.preferredLanguage], ["Notes", request.notes],
      ["Submission ID", request.submissionId], ["Time", request.timestamp]
    ].filter(function (line) { return line[1]; })
     .map(function (line) { return line[0] + ": " + line[1]; });
    MailApp.sendEmail({
      to: recipient,
      subject: "New demo request: " + request.fullName,
      body: lines.join("\n"),
      replyTo: request.email || recipient,
      name: "Digital Roots Website"
    });
  } catch (error) {
    console.error("Notification email failed: " + error.message);
  }
}

function safeCell(value) {
  const text = String(value == null ? "" : value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

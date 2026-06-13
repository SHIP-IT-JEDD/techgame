// Copy this file to config.js and fill in your Airtable credentials.
//
// SETUP:
// 1. Create an Airtable base with a table named "Submissions" (or change TABLE below).
// 2. Add these fields to the table:
//      - Name         (Single line text)
//      - Answer       (Long text)
//      - Submitted At (Single line text — filled automatically by the app)
// 3. Create a Personal Access Token at https://airtable.com/create/tokens
//    with scopes: data.records:read, data.records:write
//    and access limited to your base.
// 4. Copy Base ID from the Airtable API docs page for your base (starts with "app").

window.AIRTABLE_CONFIG = {
  PAT: 'patoxi96FlV6rhTNC.05e159d55a3cda5c68072257234871e9f152af7d6f1d2ba3cc6a0b6c7718a926',
  BASE_ID: 'appRyqom98j97hUJm',
  TABLE: 'Submissions'
};

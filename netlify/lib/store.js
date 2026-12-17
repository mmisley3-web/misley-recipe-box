// Opens this site's recipe store (Netlify Blobs).
//
// These are classic "handler(event)" functions. For that style, Netlify passes the
// Blobs credentials in the event, and @netlify/blobs needs connectLambda(event)
// to pick them up. Without it, getStore() throws MissingBlobsEnvironmentError.
//
// Explicit credentials (NETLIFY_SITE_ID + NETLIFY_BLOBS_TOKEN env vars) still
// work as an override if they are ever set.
//
// Blobs stores belong to one Netlify site, so this store is separate from the
// Misley and Morgan recipe boxes even though the code is shared.
const { getStore, connectLambda } = require("@netlify/blobs");

const STORE_NAME = "mercado-recipes";

function openStore(event) {
  const siteID = process.env.NETLIFY_SITE_ID;
  const token = process.env.NETLIFY_BLOBS_TOKEN;
  if (siteID && token) {
    return getStore({ name: STORE_NAME, siteID, token });
  }
  if (event && event.blobs) connectLambda(event);
  return getStore(STORE_NAME);
}

module.exports = { openStore };

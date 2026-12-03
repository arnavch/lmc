/* Poll database settings (Supabase).
 * Leave both values empty to run without a database: polls still work for each visitor,
 * but shared results won't appear.
 * The anon key is meant to be public. The database rules in supabase/schema.sql only let
 * visitors add votes and read totals.
 */
window.FACE_VALUE_CONFIG = {
  SUPABASE_URL: 'https://cebupmvuxkurkzqxgcfh.supabase.co',    // e.g. 'https://abcdefghijklmnop.supabase.co'
  SUPABASE_ANON_KEY: 'sb_publishable_E5TDqlZfGNKkQfYmRytckg_Bpli4cju'  // Project Settings → API → "anon public" key
};

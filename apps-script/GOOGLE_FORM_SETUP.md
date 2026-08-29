# Aura Home enquiry → Google Form → Google Sheet (setup, ~5 min, one time)

The site submits both enquiry forms (page section + modal) straight to a Google
Form. Google stores every response and mirrors it into a linked Google Sheet.
No Apps Script, no deployment, no server. You only need to do the steps below
once and paste 6 values into `sparkcity/src/lib/submitInquiry.ts`.

---

## 1. Create the Google Form
1. Go to https://forms.new
2. Title it e.g. **Aura Home Enquiries**.
3. Add **5 questions**, all of type **Short answer**, all **NOT required**
   (leave the "Required" toggle OFF — this is important, otherwise an empty
   phone/interest will make Google reject the whole submission):
   1. `Name`
   2. `Email`
   3. `Phone`
   4. `Interest`
   5. `Source`
   (The exact question titles don't matter — only the entry IDs below do.)

## 2. Link responses to a Sheet
1. Open the **Responses** tab in the form.
2. Click **Link to Sheets** → **Create a new spreadsheet** → **Create**.
   (Every submission now appears as a row automatically.)

## 3. Get the FORM_ID
1. Click **Send** → the **link** (🔗) tab → copy the URL, OR just look at the
   editor URL. You need the part after `/d/e/` and before `/viewform`:
   `https://docs.google.com/forms/d/e/`**`FORM_ID`**`/viewform`
2. That long token is your **FORM_ID**.

## 4. Get the 5 entry IDs
1. Click **Send** → **link** → **Copy**, open that `/viewform` link in a new tab.
2. Right-click the page → **View page source** (or press `Ctrl+U`).
3. Press `Ctrl+F` and search for each question's label text (e.g. `Name`).
   Near it you'll see something like `"entry.123456789"`.
   - Easier: search the source for `entry.` — you'll find 5 IDs like
     `entry.2005620554`. They appear in the same order as your questions.
4. Match each ID to its field:
   - Name     → `entry.XXXXXXXXX`
   - Email    → `entry.XXXXXXXXX`
   - Phone    → `entry.XXXXXXXXX`
   - Interest → `entry.XXXXXXXXX`
   - Source   → `entry.XXXXXXXXX`

   (Tip: if unsure of order, use the "Get pre-filled link" method — form
   ⋮ menu → **Get pre-filled link** → type a unique value in each field →
   **Get link** → the generated URL shows `entry.NNN=yourValue` pairs.)

## 5. Paste the 6 values into the code
Open `sparkcity/src/lib/submitInquiry.ts` and replace the placeholders:

```ts
const FORM_ID = 'PASTE_FORM_ID_HERE';

const ENTRY = {
  name:     'entry.PASTE_NAME_ID',
  email:    'entry.PASTE_EMAIL_ID',
  phone:    'entry.PASTE_PHONE_ID',
  interest: 'entry.PASTE_INTEREST_ID',
  source:   'entry.PASTE_SOURCE_ID',
} as const;
```

## 6. Test
1. Run the site, open either enquiry form, submit with a real name + email.
2. Check the linked Sheet — a new row should appear within a couple of seconds,
   with `Source` = `main-form` (page form) or `modal-form` (modal).

That's it. Nothing to redeploy ever again — the Form endpoint is permanent.

import "server-only";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { enc, fingerprint } from "./crypto";
import { seedTemplates } from "./seed-templates";
import { artTemplates as artTemplates1, ART_FONTS } from "./art-templates";
import { artTemplates2 } from "./art-templates-2";
import { staticTemplates, STATIC_SLUGS } from "./art-templates-static";
import { sceneTemplates, SCENE_SLUGS, SCENE_PRICES } from "./art-templates-scene";
import { sceneTemplates2, SCENE2_SLUGS, SCENE2_PRICE } from "./art-templates-scene2";
import { sceneTemplates3, SCENE3_SLUGS, SCENE3_PRICE } from "./art-templates-scene3";
import { staticTemplates2, STATIC2_SLUGS } from "./art-templates-static2";
import { staticTemplates3, STATIC3_SLUGS } from "./art-templates-static3";
const artTemplates = [...artTemplates1, ...artTemplates2, ...staticTemplates, ...sceneTemplates, ...sceneTemplates2, ...staticTemplates2, ...staticTemplates3, ...sceneTemplates3];
import { DEFAULT_SETTINGS } from "./settings-defaults";

export const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

const g = globalThis as unknown as { __db?: DatabaseSync };

function open(): DatabaseSync {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  const db = new DatabaseSync(path.join(DATA_DIR, "app.db"));
  db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;");
  migrate(db);
  seed(db);
  return db;
}

export function db(): DatabaseSync {
  if (!g.__db) g.__db = open();
  return g.__db;
}

export const now = () => new Date().toISOString();
export const uid = () => crypto.randomUUID();
export function token(len = 10) {
  const alphabet = "abcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.randomBytes(len);
  let out = "";
  for (let i = 0; i < len; i++) out += alphabet[bytes[i] % alphabet.length];
  return out;
}

function migrate(db: DatabaseSync) {
  db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    phone TEXT,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'customer',
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS templates (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    tagline TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL,
    kind TEXT NOT NULL DEFAULT 'wedding',
    layout TEXT NOT NULL,
    palette TEXT NOT NULL,
    fonts TEXT NOT NULL,
    price_pkr INTEGER NOT NULL DEFAULT 0,
    compare_pkr INTEGER,
    price_usd INTEGER NOT NULL DEFAULT 0,
    compare_usd INTEGER,
    featured INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    sort INTEGER NOT NULL DEFAULT 100,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS invitations (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    template_id TEXT NOT NULL REFERENCES templates(id),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    plan TEXT NOT NULL DEFAULT 'none',
    status TEXT NOT NULL DEFAULT 'draft',
    views INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS events (
    id TEXT PRIMARY KEY,
    invitation_id TEXT NOT NULL REFERENCES invitations(id) ON DELETE CASCADE,
    sort INTEGER NOT NULL DEFAULT 0,
    name TEXT NOT NULL,
    date TEXT NOT NULL DEFAULT '',
    start_time TEXT NOT NULL DEFAULT '',
    end_time TEXT NOT NULL DEFAULT '',
    venue TEXT NOT NULL DEFAULT '',
    address TEXT NOT NULL DEFAULT '',
    map_url TEXT NOT NULL DEFAULT '',
    dress_code TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT ''
  );
  CREATE TABLE IF NOT EXISTS guests (
    id TEXT PRIMARY KEY,
    invitation_id TEXT NOT NULL REFERENCES invitations(id) ON DELETE CASCADE,
    token TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    seats INTEGER NOT NULL DEFAULT 1,
    event_ids TEXT NOT NULL DEFAULT '[]',
    opens INTEGER NOT NULL DEFAULT 0,
    last_opened_at TEXT,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS rsvps (
    id TEXT PRIMARY KEY,
    invitation_id TEXT NOT NULL REFERENCES invitations(id) ON DELETE CASCADE,
    guest_id TEXT REFERENCES guests(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    attending TEXT NOT NULL,
    count INTEGER NOT NULL DEFAULT 1,
    event_ids TEXT NOT NULL DEFAULT '[]',
    message TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    ref TEXT UNIQUE NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    invitation_id TEXT NOT NULL REFERENCES invitations(id) ON DELETE CASCADE,
    plan TEXT NOT NULL,
    setup INTEGER NOT NULL DEFAULT 0,
    currency TEXT NOT NULL,
    amount INTEGER NOT NULL,
    method TEXT NOT NULL,
    payer_name TEXT NOT NULL DEFAULT '',
    txn_id TEXT NOT NULL DEFAULT '',
    receipt TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending',
    admin_note TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    reviewed_at TEXT
  );
  CREATE TABLE IF NOT EXISTS wishes (
    id TEXT PRIMARY KEY,
    invitation_id TEXT NOT NULL REFERENCES invitations(id) ON DELETE CASCADE,
    guest_id TEXT REFERENCES guests(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    message TEXT NOT NULL,
    hidden INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_wishes_inv ON wishes(invitation_id);
  CREATE TABLE IF NOT EXISTS site_replies (
    site TEXT NOT NULL,
    family TEXT NOT NULL,
    event TEXT NOT NULL,
    status TEXT NOT NULL,
    count INTEGER NOT NULL DEFAULT 0,
    message TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL,
    PRIMARY KEY (site, family, event)
  );
  CREATE TABLE IF NOT EXISTS visits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts INTEGER NOT NULL,
    day TEXT NOT NULL,
    path TEXT NOT NULL,
    ref TEXT,
    utm TEXT,
    country TEXT,
    device TEXT,
    browser TEXT,
    os TEXT,
    vid TEXT NOT NULL,
    sid TEXT,
    dur INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX IF NOT EXISTS visits_day ON visits(day);
  CREATE INDEX IF NOT EXISTS visits_path ON visits(path, day);
  CREATE TABLE IF NOT EXISTS clicks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts INTEGER NOT NULL,
    day TEXT NOT NULL,
    path TEXT NOT NULL,
    label TEXT NOT NULL,
    href TEXT,
    vid TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS clicks_day ON clicks(day);
  CREATE TABLE IF NOT EXISTS audit (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts TEXT NOT NULL,
    user_id TEXT,
    user_name TEXT,
    action TEXT NOT NULL,
    detail TEXT
  );
  CREATE TABLE IF NOT EXISTS coupons (
    id TEXT PRIMARY KEY,
    code TEXT UNIQUE NOT NULL,
    label TEXT,
    kind TEXT NOT NULL DEFAULT 'percent',
    value REAL NOT NULL,
    applies TEXT NOT NULL DEFAULT 'all',
    starts TEXT,
    ends TEXT,
    max_uses INTEGER,
    used INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    auto INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS links (
    name TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    target TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS links_target ON links(kind, target);
  CREATE TABLE IF NOT EXISTS wa_messages (
    id TEXT PRIMARY KEY,
    session TEXT NOT NULL,
    kind TEXT NOT NULL,
    ref TEXT,
    owner_id TEXT,
    to_phone TEXT NOT NULL,
    to_name TEXT,
    body TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'queued',
    error TEXT,
    created_at TEXT NOT NULL,
    sent_at TEXT
  );
  CREATE INDEX IF NOT EXISTS wa_q ON wa_messages(status, session, created_at);
  CREATE INDEX IF NOT EXISTS wa_ref ON wa_messages(kind, ref);
  CREATE TABLE IF NOT EXISTS wa_campaigns (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    audience TEXT NOT NULL,
    body TEXT NOT NULL,
    total INTEGER NOT NULL DEFAULT 0,
    created_by TEXT,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS wa_optout (
    phone TEXT PRIMARY KEY,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    sid TEXT PRIMARY KEY,
    vid TEXT NOT NULL,
    day TEXT NOT NULL,
    first_ts INTEGER NOT NULL,
    last_ts INTEGER NOT NULL,
    source TEXT NOT NULL,
    campaign TEXT,
    landing TEXT,
    device TEXT,
    country TEXT,
    pages INTEGER NOT NULL DEFAULT 0,
    last_path TEXT,
    stage INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX IF NOT EXISTS sessions_day ON sessions(day);
  CREATE TABLE IF NOT EXISTS track_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts INTEGER NOT NULL,
    day TEXT NOT NULL,
    sid TEXT,
    vid TEXT NOT NULL,
    name TEXT NOT NULL,
    path TEXT,
    label TEXT
  );
  CREATE INDEX IF NOT EXISTS track_events_day ON track_events(day, name);
  CREATE INDEX IF NOT EXISTS track_events_sid ON track_events(sid);
  CREATE TABLE IF NOT EXISTS order_requests (
    id TEXT PRIMARY KEY,
    ref TEXT UNIQUE NOT NULL,
    template_id TEXT NOT NULL,
    plan TEXT NOT NULL,
    amount INTEGER NOT NULL,
    currency TEXT NOT NULL DEFAULT 'PKR',
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    occasion TEXT,
    event_date TEXT,
    names_on_card TEXT,
    notes TEXT,
    status TEXT NOT NULL DEFAULT 'new',
    admin_note TEXT,
    sid TEXT,
    source TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS order_requests_status ON order_requests(status, created_at);
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_inv_user ON invitations(user_id);
  CREATE INDEX IF NOT EXISTS idx_events_inv ON events(invitation_id);
  CREATE INDEX IF NOT EXISTS idx_guests_inv ON guests(invitation_id);
  CREATE INDEX IF NOT EXISTS idx_rsvps_inv ON rsvps(invitation_id);
  CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
  `);
}

function seed(db: DatabaseSync) {
  const setIns = db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)");
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) setIns.run(k, v);
  setIns.run("auth_secret", crypto.randomBytes(32).toString("hex"));
  // Rebrand: Dawatnama -> Noor-e-Rasm (only if the admin never renamed it).
  db.prepare("UPDATE settings SET value = 'Noor-e-Rasm' WHERE key = 'site_name' AND value = 'Dawatnama'").run();
  db.prepare("UPDATE settings SET value = 'Digital invitations for every occasion, opened on any phone' WHERE key = 'site_tagline' AND value IN ('Wedding invitations your guests open on their phone', 'Digital wedding invitations your guests open on their phone')").run();

  const count = db.prepare("SELECT COUNT(*) AS c FROM templates").get() as { c: number };
  if (count.c === 0) {
    const ins = db.prepare(`INSERT INTO templates
      (id, slug, name, tagline, description, category, kind, layout, palette, fonts, price_pkr, compare_pkr, price_usd, compare_usd, featured, active, sort, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)`);
    seedTemplates.forEach((t, i) => {
      ins.run(uid(), t.slug, t.name, t.tagline, t.description, t.category, t.kind, t.layout,
        JSON.stringify(t.palette), JSON.stringify(t.fonts), t.pricePkr, t.comparePkr ?? null,
        t.priceUsd, t.compareUsd ?? null, t.featured ? 1 : 0, i, now(), now());
    });
  }

  // Designs added after the first release: insert them on servers that were seeded earlier.
  const later = ["rasm", "aubergine-darbar"];
  const addLater = db.prepare(`INSERT OR IGNORE INTO templates
    (id, slug, name, tagline, description, category, kind, layout, palette, fonts, price_pkr, compare_pkr, price_usd, compare_usd, featured, active, sort, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)`);
  seedTemplates.filter(t => later.includes(t.slug)).forEach((t, i) => {
    addLater.run(uid(), t.slug, t.name, t.tagline, t.description, t.category, t.kind, t.layout,
      JSON.stringify(t.palette), JSON.stringify(t.fonts), t.pricePkr, t.comparePkr ?? null,
      t.priceUsd, t.compareUsd ?? null, t.featured ? 1 : 0, -10 + i, now(), now());
  });

  // The illustrated collection: insert any that are missing, and keep artwork and music in step.
  for (const col of ["art TEXT NOT NULL DEFAULT ''", "music TEXT NOT NULL DEFAULT ''", "occasion TEXT NOT NULL DEFAULT ''"]) {
    try { db.exec(`ALTER TABLE templates ADD COLUMN ${col}`); } catch { /* already there */ }
  }
  const artIns = db.prepare(`INSERT OR IGNORE INTO templates
    (id, slug, name, tagline, description, category, kind, layout, palette, fonts, price_pkr, compare_pkr, price_usd, compare_usd, featured, active, sort, created_at, updated_at, art, music, occasion)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'art', ?, ?, ?, NULL, ?, NULL, ?, 1, ?, ?, ?, ?, ?, ?)`);
  const artSync = db.prepare("UPDATE templates SET art = ?, music = ?, occasion = ? WHERE slug = ?");
  artTemplates.forEach((t, i) => {
    artIns.run(uid(), t.slug, t.name, t.tagline, t.description, t.category, t.kind, JSON.stringify(t.palette), JSON.stringify(ART_FONTS),
      6500, 45, t.featured ? 1 : 0, -200 + i, now(), now(), JSON.stringify(t.art), t.music, t.occasion);
    artSync.run(JSON.stringify(t.art), t.music, t.occasion, t.slug);
  });
  try { db.exec("ALTER TABLE templates ADD COLUMN format TEXT NOT NULL DEFAULT 'static'"); } catch { /* exists */ }
  for (const col of ["coupon TEXT", "discount REAL NOT NULL DEFAULT 0"]) {
    try { db.exec(`ALTER TABLE orders ADD COLUMN ${col}`); } catch { /* already there */ }
  }
  // The first-version sample designs are retired from the shop (kept so cards already made with them still work).
  const hid = db.prepare("SELECT value FROM settings WHERE key = 'migr_hide_samples'").get() as { value: string } | undefined;
  if (!hid) {
    db.prepare("UPDATE templates SET active = 0, featured = 0 WHERE layout != 'art'").run();
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_hide_samples', '1')").run();
  }
  // Islamic-occasion designs are retired for now; new ones will replace them. Hidden, not deleted, so they can be switched back on in admin.
  const hidIslamic = db.prepare("SELECT value FROM settings WHERE key = 'migr_hide_islamic'").get() as { value: string } | undefined;
  if (!hidIslamic) {
    db.prepare("UPDATE templates SET active = 0, featured = 0 WHERE occasion IN ('Eid', 'Milad', 'Islamic', 'Ramadan')").run();
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_hide_islamic', '1')").run();
  }
  // Only full-artwork designs stay on sale (artwork fills the card, wording sits inside it).
  // Designs with a small picture on top and the wording below are hidden, not deleted: admin can switch any back on.
  const fullOnly = db.prepare("SELECT value FROM settings WHERE key = 'migr_full_only'").get() as { value: string } | undefined;
  if (!fullOnly) {
    const keep = ["lily-arch", "vellum-seal", "shalimar-garden", "royal-mughal", "night-garden", "walima-elegance", "mehndi-utsav", "minimal-botanical"];
    db.prepare(`UPDATE templates SET active = 0, featured = 0 WHERE layout = 'art' AND slug NOT IN (${keep.map(() => "?").join(",")})`).run(...keep);
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_full_only', '1')").run();
  }
  // Revised selection (owner's list): bring designs back, then hide only the anniversaries, the designs the owner
  // picked out, and the wedding designs below the owner's cut-off. Hidden, not deleted: admin can switch any back on.
  const revised = db.prepare("SELECT value FROM settings WHERE key = 'migr_selection_v2'").get() as { value: string } | undefined;
  if (!revised) {
    const picked = ["butterfly-blossom", "desert-blessings", "peony-dreams", "mosque-garden", "garden-of-noor", "safari-adventure", "enchanted-forest",
      "floral-arch", "regalia-red", "moroccan-nights", "modern-monogram", "garden-wedding", "lavender-dreams", "paper-scroll", "islamic-nikah",
      "lilac-dreams", "chinoiserie-blossom", "whimsical-woods", "starlit-pavilion", "sufi-elegance", "rajasthani-charm", "royal-aangan",
      "heritage-charm", "blush-gold", "sunset-soir-e", "artistic-brush", "azure-palace", "peony-blush", "whispering-lotus", "burgundy-royal"];
    const belowCutoff = ["celestial-nikah", "modern-classic", "desert-oasis", "mughal-grandeur", "noor-e-nikah", "velvet-vows", "peony-affair",
      "twilight-sutra", "ivory-elegance", "emerald-royale", "candlelit-vows", "minimal-muse", "crystal-affair", "rajwada-classic", "lotus-serenity",
      "rose-garden", "midnight-bloom", "champagne-chic", "mughal-heritage", "royal-durbar", "garden-soir-e", "minimal-luxe", "twilight-garden",
      "celestial-night", "white-bloom", "olive-serenity", "tuscan-terrace", "silk-brocade", "autumn-vows"];
    const hide = [...picked, ...belowCutoff];
    const q = hide.map(() => "?").join(",");
    db.prepare(`UPDATE templates SET active = 1 WHERE layout = 'art' AND occasion NOT IN ('Eid', 'Milad', 'Islamic', 'Ramadan', 'Anniversary') AND slug NOT IN (${q})`).run(...hide);
    db.prepare(`UPDATE templates SET active = 0, featured = 0 WHERE layout = 'art' AND (occasion = 'Anniversary' OR slug IN (${q}))`).run(...hide);
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_selection_v2', '1')").run();
  }
  // Owner removed three more (hidden, not deleted).
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_hide_v3'").get()) {
    db.prepare("UPDATE templates SET active = 0, featured = 0 WHERE slug IN ('garden-romance', 'heritage-floral', 'garden-arch')").run();
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_hide_v3', '1')").run();
  }
  // Real contact details replace the placeholders, unless the owner has already changed them.
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_contact_v1'").get()) {
    db.prepare("UPDATE settings SET value = 'noorerasm@gmail.com' WHERE key = 'support_email' AND value IN ('', 'hello@example.com')").run();
    db.prepare("UPDATE settings SET value = 'https://www.instagram.com/noor_e_rasm/' WHERE key = 'instagram' AND value = ''").run();
    db.prepare("UPDATE settings SET value = '' WHERE key = 'whatsapp' AND value = '923001234567'").run();
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_contact_v1', '1')").run();
  }
  // Every current design moves to the Animated format, once.
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_all_animated'").get()) {
    db.prepare(`UPDATE templates SET format = 'animated' WHERE format = 'static' AND slug NOT IN (${STATIC_SLUGS.map(() => "?").join(",")})`).run(...STATIC_SLUGS);
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_all_animated', '1')").run();
  }
  // Layered animated cards are always Animated; placed first and priced once, then admin decides.
  db.prepare(`UPDATE templates SET format = 'animated' WHERE slug IN (${SCENE_SLUGS.map(() => "?").join(",")})`).run(...SCENE_SLUGS);
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_scene_v1'").get()) {
    SCENE_SLUGS.forEach((slug, i) => db.prepare("UPDATE templates SET active = 1, featured = 1, sort = ?, price_pkr = ?, price_usd = ? WHERE slug = ?")
      .run(-400 + i, SCENE_PRICES[slug] ?? 6500, SCENE_PRICES[slug] ? 65 : 45, slug));
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_scene_v1', '1')").run();
  }
  // Owner's prices: animated cards start at Rs 4,000 (up to 6,000 by what the client needs); the story card stays at 9,000. Once.
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_price_animated_v1'").get()) {
    db.prepare("UPDATE templates SET price_pkr = 4000, price_usd = 29 WHERE format = 'animated' AND slug != 'shaadi-ka-safar'").run();
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_price_animated_v1', '1')").run();
  }
  // Owner's prices: birthday cards Rs 5,000, Aqiqah cards Rs 4,500 (one event each). Once.
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_price_bday_aqiqah_v1'").get()) {
    db.prepare("UPDATE templates SET price_pkr = 5000, price_usd = 35 WHERE occasion = 'Birthday' OR kind = 'birthday'").run();
    db.prepare("UPDATE templates SET price_pkr = 4500, price_usd = 32 WHERE occasion = 'Aqiqah'").run();
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_price_bday_aqiqah_v1', '1')").run();
  }
  // Owner's prices for single-event cards with a guest list: birthday Rs 5,000, Aqiqah Rs 4,500. Once.
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_price_kids_v1'").get()) {
    db.prepare("UPDATE templates SET price_pkr = 5000, price_usd = 35 WHERE format = 'animated' AND kind = 'birthday'").run();
    db.prepare("UPDATE templates SET price_pkr = 4500, price_usd = 32 WHERE format = 'animated' AND occasion = 'Aqiqah'").run();
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_price_kids_v1', '1')").run();
  }
  // The 24 layered cards of December 2026: always Animated; switched on, placed and priced once.
  db.prepare(`UPDATE templates SET format = 'animated' WHERE slug IN (${SCENE2_SLUGS.map(() => "?").join(",")})`).run(...SCENE2_SLUGS);
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_scene2_v1'").get()) {
    sceneTemplates2.forEach((t, i) => { const pk = SCENE2_PRICE(t);
      db.prepare("UPDATE templates SET active = 1, featured = 1, sort = ?, price_pkr = ?, price_usd = ? WHERE slug = ?").run(-380 + i, pk, pk >= 5000 ? 35 : pk >= 4500 ? 32 : 29, t.slug); });
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_scene2_v1', '1')").run();
  }
  // Shehnai Baraat was taken out of the collection.
  db.prepare("UPDATE templates SET active = 0 WHERE slug = 'shehnai-baraat'").run();
  // The handmade animated cards: always Animated; switched on, placed first and priced once.
  db.prepare(`UPDATE templates SET format = 'animated' WHERE slug IN (${SCENE3_SLUGS.map(() => "?").join(",")})`).run(...SCENE3_SLUGS);
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_scene3_v1'").get()) {
    sceneTemplates3.forEach((t, i) => { const pk = SCENE3_PRICE(t);
      db.prepare("UPDATE templates SET active = 1, featured = 1, sort = ?, price_pkr = ?, price_usd = ? WHERE slug = ?").run(-520 + i, pk, pk >= 5000 ? 35 : pk >= 4500 ? 32 : 29, t.slug); });
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_scene3_v1', '1')").run();
  }
  // The 39 new still cards: always Static; switched on, placed and priced once.
  db.prepare(`UPDATE templates SET format = 'static' WHERE slug IN (${STATIC2_SLUGS.map(() => "?").join(",")})`).run(...STATIC2_SLUGS);
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_static2_v1'").get()) {
    STATIC2_SLUGS.forEach((slug, i) => db.prepare("UPDATE templates SET active = 1, featured = 1, sort = ?, price_pkr = 1500, price_usd = 12 WHERE slug = ?").run(-360 + i, slug));
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_static2_v1', '1')").run();
  }
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_static2_turban'").get()) {
    db.prepare("UPDATE templates SET active = 1, featured = 1, sort = -360 + 25, price_pkr = 1500, price_usd = 12 WHERE slug = 'st-groom-turban'").run();
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_static2_turban', '1')").run();
  }
  // The 50 handmade still cards: always Static; switched on, placed first and priced once.
  db.prepare(`UPDATE templates SET format = 'static' WHERE slug IN (${STATIC3_SLUGS.map(() => "?").join(",")})`).run(...STATIC3_SLUGS);
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_static3_v1'").get()) {
    STATIC3_SLUGS.forEach((slug, i) => db.prepare("UPDATE templates SET active = 1, featured = 1, sort = ?, price_pkr = 1500, price_usd = 12 WHERE slug = ?").run(-460 + i, slug));
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_static3_v1', '1')").run();
  }
  // Static cards (finished artworks) always sit in the Static format; switched on once, then admin decides.
  db.prepare(`UPDATE templates SET format = 'static' WHERE slug IN (${STATIC_SLUGS.map(() => "?").join(",")})`).run(...STATIC_SLUGS);
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_static_cards'").get()) {
    db.prepare(`UPDATE templates SET active = 1 WHERE slug IN (${STATIC_SLUGS.map(() => "?").join(",")})`).run(...STATIC_SLUGS);
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_static_cards', '1')").run();
  }
  // Show the illustrated collection first: older designs move after it, once.
  // December 2026 prices: every still card Rs 1,500 ($12), every animated card Rs 2,500 ($19).
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_prices_2026_12'").get()) {
    db.prepare("UPDATE templates SET price_pkr = 1500, price_usd = 12 WHERE format = 'static'").run();
    db.prepare("UPDATE templates SET price_pkr = 2500, price_usd = 19 WHERE format = 'animated'").run();
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_prices_2026_12', '1')").run();
  }
  // Google tag and Search Console code: fill them in once if they were saved empty.
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_google_ids'").get()) {
    db.prepare("UPDATE settings SET value = 'GTM-WDSMQMPZ' WHERE key = 'ga_id' AND value = ''").run();
    db.prepare("UPDATE settings SET value = 'Y6mgbmrV_c4S0yM2Ab7Ab0_FktHqr4Rl3bi5fo5t8cw' WHERE key = 'gsc_verify' AND value = ''").run();
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_google_ids', '1')").run();
  }
  // Short links for cards that are already live.
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_links_v1'").get()) {
    const clean = (t: string) => t.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
    const rows = db.prepare("SELECT slug, title FROM invitations WHERE status = 'live' AND plan != 'none'").all() as { slug: string; title: string }[];
    for (const r of rows) {
      const base = clean(r.title) || r.slug;
      for (let i = 1; i < 50; i++) {
        const name = i === 1 ? base : `${base}-${i}`;
        if (name.length >= 3 && !db.prepare("SELECT 1 FROM links WHERE name = ?").get(name)) { db.prepare("INSERT INTO links (name, kind, target, created_at) VALUES (?, 'card', ?, ?)").run(name, r.slug, now()); break; }
      }
    }
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_links_v1', '1')").run();
  }
  // Encrypt personal details that were saved before encryption existed. Runs once; values already encrypted are skipped.
  if (!db.prepare("SELECT value FROM settings WHERE key = 'migr_encrypt_v1'").get()) {
    const plan: [string, string, string[]][] = [
      ["guests", "id", ["name", "phone"]], ["users", "id", ["phone"]], ["rsvps", "id", ["name", "message"]], ["wishes", "id", ["name", "message"]],
      ["orders", "id", ["payer_name", "txn_id"]], ["wa_messages", "id", ["to_phone", "to_name", "body"]], ["site_replies", "rowid", ["message"]],
    ];
    db.exec("BEGIN");
    try {
      for (const [table, idc, cols] of plan) {
        const rows = db.prepare(`SELECT ${idc} AS k, ${cols.join(", ")} FROM ${table}`).all() as Record<string, unknown>[];
        const up = db.prepare(`UPDATE ${table} SET ${cols.map(c => `${c} = ?`).join(", ")} WHERE ${idc} = ?`);
        for (const r of rows) {
          const vals = cols.map(c => (r[c] == null ? null : enc(String(r[c]))));
          up.run(...(vals as (string | null)[]), r.k as string);
        }
      }
      const outs = db.prepare("SELECT phone FROM wa_optout").all() as { phone: string }[];
      for (const o of outs) if (/^\d+$/.test(o.phone)) { db.prepare("DELETE FROM wa_optout WHERE phone = ?").run(o.phone); db.prepare("INSERT OR IGNORE INTO wa_optout (phone, created_at) VALUES (?, ?)").run(fingerprint(o.phone), now()); }
      db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_encrypt_v1', '1')").run();
      db.exec("COMMIT");
    } catch (e) { db.exec("ROLLBACK"); console.error("Encryption step failed, will retry on next start:", e); }
  }
  const moved = db.prepare("SELECT value FROM settings WHERE key = 'migr_art_first'").get() as { value: string } | undefined;
  if (!moved) {
    db.prepare("UPDATE templates SET featured = 0 WHERE layout != 'art'").run();
    db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('migr_art_first', '1')").run();
  }

  const admins = db.prepare("SELECT COUNT(*) AS c FROM users WHERE role = 'admin'").get() as { c: number };
  if (admins.c === 0) {
    const email = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
    const pass = process.env.ADMIN_PASSWORD || "change-me-now";
    db.prepare("INSERT OR IGNORE INTO users (id, email, name, password_hash, role, created_at) VALUES (?, ?, ?, ?, 'admin', ?)")
      .run(uid(), email, "Admin", bcrypt.hashSync(pass, 10), now());
    db.prepare("UPDATE users SET role = 'admin' WHERE email = ?").run(email);
  }
}

import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { DEFAULT_SERVICES } from '../config/defaultServices.js';
import { putSettings, saveService, serviceFromRow, transaction } from './store.js';

// Only called while holding the startup advisory lock. Seed the Nepal public catalog only into a verified empty target.
export async function migrateOnce(pool, dir, source, restorePreview = false) {
  const [flags] = await pool.query("SELECT value FROM settings WHERE `key`='nepalMigrated'");
  if (flags[0]?.value === 'true') return;
  if (flags.length) {
    if (restorePreview && flags[0].value === 'awaitingRestore') return;
    throw new Error('Finish the Nepal catalog restore in Preview before publishing.');
  }
  if (restorePreview) {
    const [[row]] = await pool.query('SELECT (SELECT COUNT(*) FROM services)+(SELECT COUNT(*) FROM complaints)+(SELECT COUNT(*) FROM settings)+(SELECT COUNT(*) FROM admin_users) AS records');
    if (Number(row.records) !== 0) throw new Error('Refusing to initialize over existing Nepal data.');
    await pool.execute('INSERT INTO settings (`key`,value) VALUES (?,?)', ['nepalMigrated', 'awaitingRestore']);
    return;
  }
  if (!source) {
    await transaction(pool, async db => {
      const [[row]] = await db.query('SELECT (SELECT COUNT(*) FROM services)+(SELECT COUNT(*) FROM complaints)+(SELECT COUNT(*) FROM settings)+(SELECT COUNT(*) FROM admin_users) AS records');
      if (Number(row.records) !== 0) throw new Error('Refusing to seed an existing database.');
      for (const service of DEFAULT_SERVICES) await saveService(db, service.id, service);
      await db.execute('INSERT INTO settings (`key`,value) VALUES (?,?), (?,?)', ['nepalMigrated','true','catalogSeeded','true']);
    });
    console.log('Nepal catalog initialized', { services: DEFAULT_SERVICES.length });
    return;
  }
  if (!path.isAbsolute(source)) throw new Error('NEPAL_SQLITE_PATH must be absolute.');
  const { DatabaseSync } = await import('node:sqlite');
  const old = new DatabaseSync(source, { readOnly: true });
  const copied = [];
  try {
    old.exec('BEGIN');
    const services = old.prepare('SELECT * FROM services').all();
    if (!services.length) throw new Error('Source catalog empty. Check NEPAL_SQLITE_PATH.');
    const settings = Object.create(null);
    for (const { key, value } of old.prepare('SELECT key,value FROM settings').all()) {
      try { settings[key] = JSON.parse(value); } catch { settings[key] = value; }
    }
    const tickets = old.prepare('SELECT * FROM complaints').all();
    await transaction(pool, async db => {
      const [rows] = await db.query('SELECT (SELECT COUNT(*) FROM services)+(SELECT COUNT(*) FROM complaints)+(SELECT COUNT(*) FROM settings) AS records');
      if (rows[0].records) throw new Error('Refusing to replace existing Nepal data.');
      for (const row of services) {
        const service = serviceFromRow(row);
        const encoded = row.image_data || (row.image_url?.startsWith('data:') ? row.image_url : '');
        let bytes = row.image_blob?.length ? Buffer.from(row.image_blob) : encoded ? Buffer.from(encoded.split(',').pop(), 'base64') : null;
        if (service.imageUrl?.startsWith('data:')) service.imageUrl = null;
        if (!bytes && row.image_url?.startsWith('/')) {
          const name = path.basename(row.image_url);
          const candidates = [path.join(path.dirname(source), 'uploads/services', name),
            path.join('client/public/service-photos', name)];
          for (const file of candidates) {
            try { bytes = await fs.readFile(file); break; }
            catch (e) { if (e.code !== 'ENOENT') throw e; }
          }
          if (!bytes) throw new Error('Missing local artwork for ' + row.id);
        }
        await saveService(db, row.id, service, null, bytes);
      }
      await putSettings(db, settings);
      for (const t of tickets) {
        let name = null;
        if (t.screenshot_path) {
          const from = path.join(path.dirname(source), 'uploads', path.basename(t.screenshot_path));
          name = randomUUID();
          const to = path.join(dir, 'complaints', name);
          try { await fs.copyFile(from, to); copied.push(to); }
          catch (e) {
            if (e.code !== 'ENOENT') throw e;
            console.warn('Missing legacy screenshot for ticket', t.id);
            name = null;
          }
        }
        await db.execute('INSERT INTO complaints (id,full_name,phone,subject,details,screenshot_path,original_filename,created_at) VALUES (?,?,?,?,?,?,?,?)',
          [t.id,t.full_name,t.phone,t.subject,t.details,name,t.original_filename,new Date(t.created_at.includes('T') ? t.created_at : t.created_at + 'Z')]);
      }
      await db.execute('INSERT INTO settings (`key`,value) VALUES (?,?)', ['nepalMigrated','true']);
    });
    console.log('Nepal migration complete', { services: services.length, complaints: tickets.length });
  } catch (e) {
    await Promise.all(copied.map(file => fs.rm(file, { force: true })));
    throw e;
  } finally { old.close(); }
}

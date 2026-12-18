import { readFile, lstat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

export const models = {
  'fx-ex': ['feed-aquafeed-extruder', 'Twin-screw wet extruder'],
  'fx-wd': ['water-drop-hammer-mill', 'Water-drop hammer mill'],
  'fx-mp': ['twin-shaft-paddle-mixer', 'Twin-shaft paddle mixer'],
  'fx-tv': ['vertical-tmr-mixer', 'Stationary single-auger vertical TMR mixer'],
  'fx-rb': ['silage-round-baler-wrapper', 'Silage round baler and wrapper'],
  'fx-pv': ['vertical-ring-die-pellet-mill', 'Vertical ring-die pellet mill'],
  'fx-mr': ['horizontal-ribbon-mixer', 'Horizontal ribbon mixer'],
  'fx-pm': ['ring-die-pellet-mill', 'Horizontal ring-die pellet mill'],
};
const host = 'https://media.fodderax.com/machines/';
const sha = data => createHash('sha256').update(data).digest('hex');
const probe = file => JSON.parse(execFileSync('ffprobe', ['-v','error','-show_entries',
  'stream=codec_name,codec_type,height,width:format=duration','-of','json',file], { encoding:'utf8' }));

function transcript(bytes, duration) {
  const blocks = bytes.toString('utf8').replace(/^\uFEFF/,'').replace(/\r/g,'').trim().split(/\n\s*\n/);
  if (blocks.shift() !== 'WEBVTT' || !blocks.length) throw Error('VTT header');
  const seconds = s => s.split(':').reduce((n,v)=>n*60+Number(v),0);
  return blocks.map(block => {
    const lines = block.split('\n');
    if (!lines[0].includes('-->')) lines.shift();
    const time = /^(\d\d:\d\d:\d\d\.\d{3}) --> (\d\d:\d\d:\d\d\.\d{3})$/.exec(lines.shift());
    const text = lines.join(' ').trim();
    if (!time || seconds(time[2]) > duration + 0.1 || seconds(time[1]) >= seconds(time[2]) || !text || /[<>]/.test(text)) throw Error('VTT cue');
    return text;
  }).join(' ');
}

// Approval binds the reviewed visual variant, actual publication and CDN/CORS
// checks to immutable bytes. A package alone never authorizes publication.
export async function readVideos(root, approvals) {
  const ready = {};
  if (!root || !Object.keys(approvals).length) return ready;
  let manifest;
  try { manifest = await readFile(join(root, 'manifest.json')); }
  catch { return ready; }
  for (const [key, [slug, name]] of Object.entries(models)) {
    const approval = approvals[key];
    if (!approval) continue;
    try {
      const { uploadDate } = approval;
      if (approval.manifestSha256 !== sha(manifest) || approval.variant !== name ||
        approval.slug !== slug || approval.corsAndFilesVerified !== true ||
        !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(uploadDate) ||
        new Date(uploadDate).toISOString().replace('.000Z','Z') !== uploadDate ||
        Date.parse(uploadDate) > Date.now()) throw Error('unconfirmed metadata');
      const entry = JSON.parse(manifest)[key];
      const { files, durationSeconds: duration, burnedIn } = entry;
      if (!Number.isFinite(duration) || duration <= 0 || typeof burnedIn !== 'boolean' || files.length !== 4) throw Error('manifest');
      let text;
      for (const suffix of ['-720p.mp4','-1080p.mp4','.webp','.en.vtt']) {
        const filename = key + suffix;
        const file = join(root, 'machines', filename);
        const meta = files.find(f => f.name === filename);
        if (!meta || !(await lstat(file)).isFile()) throw Error('file');
        const bytes = await readFile(file);
        if (!bytes.length || bytes.length !== meta.bytes || sha(bytes) !== meta.sha256) throw Error('checksum');
        if (suffix === '.en.vtt') {
          text = transcript(bytes, duration);
          if (key === 'fx-pm' && /\b(?:FX[- ]?)?PM[ -]?\d+|\b420\b/i.test(text)) throw Error('numbered mill');
          continue;
        }
        const media = probe(file);
        const stream = media.streams.find(s => s.codec_type === 'video');
        if (!stream?.width || !stream.height) throw Error('stream');
        if (suffix === '.webp') {
          if (stream.codec_name !== 'webp') throw Error('poster');
        } else if (stream.height !== parseInt(suffix.slice(1)) || stream.codec_name !== 'h264' ||
          !Number.isFinite(Number(media.format.duration)) || Math.abs(Number(media.format.duration) - duration) > 0.15) throw Error('rendition');
      }
      const base = host + key;
      ready[slug] = { key, name, text, burnedIn, base, schema: {
        '@context':'https://schema.org', '@type':'VideoObject',
        name:key.toUpperCase() + ' · ' + name,
        description:'The animation illustrates the operating principle of this machine.',
        thumbnailUrl:base+'.webp', contentUrl:base+'-1080p.mp4',
        uploadDate, duration:'PT'+duration+'S', inLanguage:'en', transcript:text,
      }};
    } catch (error) {
      console.warn('Machine video disabled:', key, error.message);
    }
  }
  return ready;
}

const mediaBase = import.meta.env.EXPLAINER_BASE;

// Playlist positions correspond to the media filenames. Keep the approved text together.
export const showcase = {
  kicker: 'Process Animations · Industry Reference',
  heading: 'Feed & Forage Line Process Animations',
  subtitle: 'Watch one-minute 2D process animations comparing ranch TMR workflows, ground-level workshops, and multi-story feed towers.',
  browse: 'Explore All Solutions →',
  note: 'All six videos are 2D process animations for industry reference only, with final configurations confirmed per project.',
  controls: {
    play: 'Play Animation',
    resolution: 'Resolution',
    auto: 'Auto',
    playLabel: 'Play process animation: {Video Title} ({Duration}, English audio with burned-in subtitles and optional captions)',
    videoLabel: '{Video Title} — Fodderax 2D process animation (industry reference)',
    captions: 'English captions',
    fallback: 'Your browser does not support HTML5 video playback. Use the links below to view matched line specifications or contact Fodderax.',
    selected: 'Selected process animation: {Video Title} ({Duration}), industry reference.',
    related: 'Related Fodderax pages for {Video Title}',
    enable: 'Enable English captions',
    disable: 'Disable English captions',
    region: '{Group Name} process animations'
  },
  groups: [
    'Forage, TMR & Alfalfa',
    'Ruminant Feed Pellet Lines',
    'Poultry Feed Pellet Lines'
  ],
  videos: [
    {
      id: '01',
      group: 0,
      title: 'Cattle & Sheep Forage-to-TMR Workflow',
      label: 'Cattle & Sheep',
      spec: 'Forage-to-TMR',
      duration: '1:08',
      badge: 'Process Animation · 1:08 · Ranch Workflow',
      summary: 'Forage chopped in the field enters bunker silos or wrapped bales, while unloaded bunker silage, shredded hay, and concentrate mix into TMR.',
      alt: '2D animation preview of cattle and sheep silage storage, straw shredding, and TMR feeding.',
      links: [
        {
          label: 'Cattle & Sheep Forage & TMR',
          href: '/solutions/ruminant-forage-tmr/'
        },
        {
          label: 'TMR Feed Mixers (3–20 m³)',
          href: '/solutions/tmr-feed-mixer-manufacturer/'
        },
        {
          label: 'FX-RB Silage Round Baler & Wrapper',
          href: '/products/silage-round-baler-wrapper/'
        }
      ]
    },
    {
      id: '02',
      group: 0,
      title: 'Ground-Level Forage & Alfalfa Pellet Line',
      label: 'Forage & Alfalfa',
      spec: 'Ground-Level',
      duration: '1:04',
      badge: 'Process Animation · 1:04 · Industry Ref.',
      summary: 'Across one ground floor, fresh alfalfa dries before grinding while dry hay bypasses the dryer for grinding, FX-PV vertical pelleting, and bagging.',
      alt: '2D animation preview of a ground-level alfalfa and hay pellet line with dryer bypass.',
      links: [
        {
          label: 'Alfalfa & Grass Pellet Line',
          href: '/solutions/alfalfa-grass-pellet-line/'
        },
        {
          label: 'FX-PV Vertical Ring-Die Pellet Mill',
          href: '/products/vertical-ring-die-pellet-mill/'
        },
        {
          label: 'FX-DR Rotary & Belt Feed Dryer',
          href: '/products/feed-belt-rotary-dryer/'
        }
      ]
    },
    {
      id: '03',
      group: 1,
      title: 'Flat-Floor Ruminant Feed Pellet Line (1–3 t/h)',
      label: 'Flat-Floor',
      spec: '1–3 t/h',
      duration: '1:17',
      badge: 'Process Animation · 1:17 · Industry Ref.',
      summary: 'This single-story line grinds grain coarsely, blends warm molasses, and routes feed to direct mash bagging or cooled 5–8 mm pellets.',
      alt: '2D animation preview of a single-story flat-floor ruminant feed pellet line layout.',
      links: [
        {
          label: '1–5 t/h Feed Pellet Line',
          href: '/solutions/1-5-tph-feed-pellet-production-line/'
        },
        {
          label: 'FX-MP Twin-Shaft Paddle Mixer',
          href: '/products/twin-shaft-paddle-mixer/'
        },
        {
          label: 'FX-WD Water-Drop Hammer Mill',
          href: '/products/water-drop-hammer-mill/'
        }
      ]
    },
    {
      id: '04',
      group: 1,
      title: 'Commercial Ruminant Feed Pellet Line (2–10 t/h)',
      label: 'Tower',
      spec: '2–10 t/h',
      duration: '1:18',
      badge: 'Process Animation · 1:18 · Industry Ref.',
      summary: 'This vertical steel-frame plant stacks automated batching bins above heated molasses mixing to deliver bagged mash or cooled 5–8 mm pellets.',
      alt: '2D animation preview of an automated commercial cattle and sheep concentrate pellet line.',
      links: [
        {
          label: 'Commercial Feed Mill Lines',
          href: '/solutions/commercial-feed-aqua/'
        },
        {
          label: 'Commercial Feed Mill Machinery',
          href: '/products/commercial-feed-mills/'
        },
        {
          label: 'FX-BG Automatic Bagging Scale',
          href: '/products/automatic-bagging-scale/'
        }
      ]
    },
    {
      id: '05',
      group: 2,
      title: 'Flat-Floor Poultry Feed Pellet Line (1–2 t/h)',
      label: 'Flat-Floor',
      spec: '1–2 t/h',
      duration: '1:16',
      badge: 'Process Animation · 1:16 · Industry Ref.',
      summary: 'This single-story warehouse line routes mixed layer mash to bagging while pellets pass cooling first, then optional crumbling and fines recycling.',
      alt: '2D animation preview of a flat-floor poultry feed line with cooling and optional crumbling.',
      links: [
        {
          label: '1–5 t/h Feed Pellet Line',
          href: '/solutions/1-5-tph-feed-pellet-production-line/'
        },
        {
          label: 'Poultry Self-Mix Workshops',
          href: '/solutions/on-farm-poultry-feed/'
        },
        {
          label: 'FX-PM Ring-Die Pellet Mill',
          href: '/products/ring-die-pellet-mill/'
        }
      ]
    },
    {
      id: '06',
      group: 2,
      title: 'Steel-Tower Poultry Feed Pellet Line (6–10 t/h)',
      label: 'Steel-Tower',
      spec: '6–10 t/h',
      duration: '1:14',
      badge: 'Process Animation · 1:14 · Industry Ref.',
      summary: 'A six-story steel tower uses gravity flow for automated batching, layer-mash bypass, steam pelleting, cooling, optional post-cooler chick crumbling, and bagging.',
      alt: '2D animation preview of a six-story steel-tower poultry feed line with gravity flow.',
      links: [
        {
          label: 'Commercial Feed Mill Lines',
          href: '/solutions/commercial-feed-aqua/'
        },
        {
          label: 'FX-PM Ring-Die Pellet Mill',
          href: '/products/ring-die-pellet-mill/'
        },
        {
          label: 'FX-CL Counterflow Pellet Cooler',
          href: '/products/counterflow-pellet-cooler/'
        }
      ]
    }
  ]
} as const;

export const explainers = showcase.videos.map((film) => {
  const path = mediaBase + '/' + film.id;
  const { duration } = film;
  const format = (template: string) =>
    template.replace('{Video Title}', film.title).replace('{Duration}', duration);
  return {
    ...film,
    playLabel: format(showcase.controls.playLabel),
    videoLabel: format(showcase.controls.videoLabel),
    selected: format(showcase.controls.selected),
    related: format(showcase.controls.related),
    poster: path + '.webp',
    thumbnail: path + '-thumb.webp',
    captions: path + '.vtt',
    hd: path + '-720p.mp4',
    full: path + '-1080p.mp4',
  };
});

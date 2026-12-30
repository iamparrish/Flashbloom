(() => {
  'use strict';

  /* =========================================================================
     1. DATA DEFINITIONS: LAYOUTS, 24 FRAMES, FILTERS, STICKERS, TEXT OPTIONS
     ========================================================================= */

  const LAYOUTS = [
    {
      id: 'single-portrait',
      name: '4:5 Portrait',
      desc: '1 big shot',
      w: 1200,
      h: 1580,
      slots: [
        { x: 90, y: 90, w: 1020, h: 1275 }
      ],
      footerRect: { x: 90, y: 1385, w: 1020, h: 145 }
    },
    {
      id: 'strip-3',
      name: '3-Photo Strip',
      desc: '3 stacked shots',
      w: 1200,
      h: 2940,
      slots: [
        { x: 100, y: 110, w: 1000, h: 800 },
        { x: 100, y: 966, w: 1000, h: 800 },
        { x: 100, y: 1822, w: 1000, h: 800 }
      ],
      footerRect: { x: 100, y: 2650, w: 1000, h: 220 }
    },
    {
      id: 'strip-4',
      name: '4-Photo Strip',
      desc: '4 arcade shots',
      w: 1200,
      h: 3780,
      slots: [
        { x: 100, y: 110, w: 1000, h: 780 },
        { x: 100, y: 942, w: 1000, h: 780 },
        { x: 100, y: 1774, w: 1000, h: 780 },
        { x: 100, y: 2606, w: 1000, h: 780 }
      ],
      footerRect: { x: 100, y: 3420, w: 1000, h: 270 }
    },
    {
      id: 'grid-2x2',
      name: '2x2 Grid',
      desc: '4 quad shots',
      w: 1200,
      h: 1580,
      slots: [
        { x: 84, y: 100, w: 494, h: 580 },
        { x: 622, y: 100, w: 494, h: 580 },
        { x: 84, y: 724, w: 494, h: 580 },
        { x: 622, y: 724, w: 494, h: 580 }
      ],
      footerRect: { x: 84, y: 1332, w: 1032, h: 196 }
    },
    {
      id: 'postcard',
      name: 'Postcard',
      desc: '1 large + 2 small',
      w: 1600,
      h: 1200,
      slots: [
        { x: 88, y: 96, w: 840, h: 1008 },
        { x: 976, y: 96, w: 536, h: 390 },
        { x: 976, y: 526, w: 536, h: 390 }
      ],
      footerRect: { x: 976, y: 938, w: 536, h: 166 }
    }
  ];

  const FRAME_CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'classic', label: 'Classic' },
    { id: 'neon', label: 'Neon' },
    { id: 'cute', label: 'Cute' },
    { id: 'retro', label: 'Retro' },
    { id: 'party', label: 'Party' }
  ];

  const BESPOKE_FRAMES = [
    { id: 'classic-white', name: 'Classic White', cat: 'classic', darkText: true, slotRadius: 6 },
    { id: 'film-strip', name: 'Film Strip', cat: 'retro', darkText: false, slotRadius: 4 },
    { id: 'polaroid', name: 'Polaroid', cat: 'classic', darkText: true, slotRadius: 2 },
    { id: 'neon-glow', name: 'Neon Glow', cat: 'neon', darkText: false, slotRadius: 14 },
    // 14 Cute & Lovely Custom Illustrated Frames (156 total!)
    { id: 'strawberry-shortcake', name: 'Berry Cake', cat: 'cute', darkText: true, slotRadius: 20 },
    { id: 'boba-cafe', name: 'Boba Shop', cat: 'cute', darkText: true, slotRadius: 16 },
    { id: 'teddy-picnic', name: 'Teddy Bear', cat: 'cute', darkText: true, slotRadius: 18 },
    { id: 'bunny-clouds', name: 'Bunny Sky', cat: 'cute', darkText: true, slotRadius: 22 },
    { id: 'froggy-garden', name: 'Froggy Pond', cat: 'cute', darkText: true, slotRadius: 18 },
    { id: 'cat-cafe', name: 'Kitty Paws', cat: 'cute', darkText: true, slotRadius: 18 },
    { id: 'love-letter', name: 'Love Letter', cat: 'cute', darkText: true, slotRadius: 10 },
    { id: 'tulip-bouquet', name: 'Tulip Vase', cat: 'cute', darkText: true, slotRadius: 16 },
    { id: 'starry-dreamcatch', name: 'Dreamy Moon', cat: 'cute', darkText: false, slotRadius: 18 },
    { id: 'fairycore-mushroom', name: 'Toadstool', cat: 'cute', darkText: true, slotRadius: 16 },
    { id: 'coquette-pearls', name: 'Coquette Lace', cat: 'cute', darkText: true, slotRadius: 20 },
    { id: 'honey-pancakes', name: 'Honey Toast', cat: 'cute', darkText: true, slotRadius: 16 },
    { id: 'mermaid-shell', name: 'Pearl Shell', cat: 'cute', darkText: true, slotRadius: 20 },
    { id: 'cherry-soda', name: 'Cherry Fizz', cat: 'cute', darkText: true, slotRadius: 18 },
    // 12 Unique Showstopper Frames (featured early for instant discovery!)
    { id: 'kpop-photocard', name: 'K-Pop Deco', cat: 'cute', darkText: true, slotRadius: 18 },
    { id: 'retro-os95', name: 'Window 95', cat: 'retro', darkText: true, slotRadius: 0 },
    { id: 'magazine-vogue', name: 'Glossy Cover', cat: 'classic', darkText: false, slotRadius: 4 },
    { id: 'cyber-hud', name: 'Cyber HUD', cat: 'neon', darkText: false, slotRadius: 8 },
    { id: 'stained-glass', name: 'Stained Glass', cat: 'party', darkText: false, slotRadius: 10 },
    { id: 'japanese-purikura', name: 'Purikura', cat: 'cute', darkText: true, slotRadius: 20 },
    { id: 'vinyl-sleeve', name: 'Album Cover', cat: 'retro', darkText: false, slotRadius: 4 },
    { id: 'ticket-stub', name: 'Admit One', cat: 'retro', darkText: true, slotRadius: 10 },
    { id: 'scrapbook-tape', name: 'Washi Craft', cat: 'cute', darkText: true, slotRadius: 4 },
    { id: 'celestial-tarot', name: 'Tarot Gold', cat: 'party', darkText: false, slotRadius: 14 },
    { id: 'terrazzo-bauhaus', name: 'Bauhaus Geo', cat: 'classic', darkText: true, slotRadius: 0 },
    { id: 'wanted-poster', name: 'Wanted Wild', cat: 'retro', darkText: true, slotRadius: 4 },
    // 12 Brand-New Ultra-Unique Custom Illustrated Frames (142 total)
    { id: 'stained-denim', name: 'Denim Stitch', cat: 'retro', darkText: false, slotRadius: 10 },
    { id: 'synth-grid-3d', name: 'Horizon 80s', cat: 'neon', darkText: false, slotRadius: 8 },
    { id: 'japanese-ukiyoe', name: 'Wave & Sun', cat: 'classic', darkText: true, slotRadius: 6 },
    { id: 'cinema-clapper', name: 'Film Clapper', cat: 'retro', darkText: false, slotRadius: 4 },
    { id: 'koi-pond', name: 'Koi & Lily', cat: 'cute', darkText: false, slotRadius: 18 },
    { id: 'stained-terracotta', name: 'Azulejo Tile', cat: 'party', darkText: true, slotRadius: 10 },
    { id: 'comic-manga', name: 'Manga Action', cat: 'retro', darkText: true, slotRadius: 2 },
    { id: 'vinyl-jukebox', name: 'Neon Jukebox', cat: 'party', darkText: false, slotRadius: 14 },
    { id: 'magic-potion', name: 'Alchemist', cat: 'neon', darkText: false, slotRadius: 12 },
    { id: 'pixel-rpg-box', name: 'RPG Dialogue', cat: 'neon', darkText: false, slotRadius: 0 },
    { id: 'origami-fold', name: 'Origami Geo', cat: 'cute', darkText: true, slotRadius: 4 },
    { id: 'rainbow-prism-glass', name: 'Prism Glass', cat: 'party', darkText: true, slotRadius: 18 },
    // 10 Custom Illustrated Frames
    { id: 'cassette-jcard', name: 'Cassette 90s', cat: 'retro', darkText: true, slotRadius: 6 },
    { id: 'gameboy-pocket', name: 'Pocket Retro', cat: 'retro', darkText: false, slotRadius: 4 },
    { id: 'passport-stamp', name: 'Passport', cat: 'classic', darkText: true, slotRadius: 6 },
    { id: 'matchbook-vintage', name: 'Matchbook', cat: 'retro', darkText: true, slotRadius: 8 },
    { id: 'kintsugi-gold', name: 'Kintsugi Gold', cat: 'party', darkText: false, slotRadius: 6 },
    { id: 'arcade-marquee', name: 'Coin Arcade', cat: 'neon', darkText: false, slotRadius: 10 },
    { id: 'candy-wrapper', name: 'Candy Foil', cat: 'cute', darkText: true, slotRadius: 18 },
    { id: 'pressed-flowers', name: 'Herbarium', cat: 'cute', darkText: true, slotRadius: 4 },
    { id: 'instant-film-600', name: 'Spectrum 600', cat: 'classic', darkText: true, slotRadius: 4 },
    { id: 'cyber-circuit', name: 'Circuit PCB', cat: 'neon', darkText: false, slotRadius: 8 },
    // Remaining 20 Bespoke Frames
    { id: 'retro-sunset', name: 'Retro Sunset', cat: 'retro', darkText: true, slotRadius: 16 },
    { id: 'y2k-chrome', name: 'Y2K Chrome', cat: 'neon', darkText: true, slotRadius: 18 },
    { id: 'floral-garden', name: 'Floral Garden', cat: 'cute', darkText: true, slotRadius: 14 },
    { id: 'birthday-party', name: 'Birthday Party', cat: 'party', darkText: true, slotRadius: 14 },
    { id: 'wedding-gold', name: 'Wedding Gold', cat: 'party', darkText: true, slotRadius: 4 },
    { id: 'comic-pop', name: 'Comic Pop', cat: 'retro', darkText: true, slotRadius: 6 },
    { id: 'starry-night', name: 'Starry Night', cat: 'neon', darkText: false, slotRadius: 14 },
    { id: 'minimal-black', name: 'Minimal Black', cat: 'classic', darkText: false, slotRadius: 0 },
    { id: 'cute-hearts', name: 'Cute Hearts', cat: 'cute', darkText: true, slotRadius: 20 },
    { id: 'festive-lights', name: 'Festive Lights', cat: 'party', darkText: false, slotRadius: 12 },
    { id: 'ocean-waves', name: 'Ocean Waves', cat: 'cute', darkText: true, slotRadius: 16 },
    { id: 'newspaper', name: 'Newspaper', cat: 'retro', darkText: true, slotRadius: 2 },
    { id: 'checkerboard', name: 'Checkerboard', cat: 'retro', darkText: true, slotRadius: 8 },
    { id: 'disco-fever', name: 'Disco Fever', cat: 'party', darkText: false, slotRadius: 14 },
    { id: 'pastel-rainbow', name: 'Pastel Rainbow', cat: 'cute', darkText: true, slotRadius: 18 },
    { id: 'arcade-pixel', name: 'Arcade Pixel', cat: 'neon', darkText: false, slotRadius: 0 },
    { id: 'botanical-sage', name: 'Botanical Sage', cat: 'classic', darkText: true, slotRadius: 12 },
    { id: 'holographic', name: 'Holo Foil', cat: 'neon', darkText: true, slotRadius: 16 },
    { id: 'gingham-picnic', name: 'Gingham Picnic', cat: 'cute', darkText: true, slotRadius: 12 },
    { id: 'cloud-nine', name: 'Cloud Nine', cat: 'cute', darkText: true, slotRadius: 22 }
  ];

  // 84 curated themed frames (total = 120 distinct frames)
  const THEMED_FRAME_SPECS = [
    // Classic & Minimal (16)
    { id: 'ivory-linen', name: 'Ivory Linen', cat: 'classic', bg: ['#FDFBF7', '#F5EFE6'], pat: 'constellation', bdr: 'double', motif: 'deco', acc: ['#C7B8A1', '#8C7A65'], darkText: true, slotRadius: 4 },
    { id: 'soft-blush', name: 'Soft Blush', cat: 'classic', bg: ['#FFF0F4', '#FFE1EA'], pat: 'drip', bdr: 'lace', motif: 'sparkles', acc: ['#FF4F8B', '#F7B8CC'], darkText: true, slotRadius: 14 },
    { id: 'espresso-dark', name: 'Espresso', cat: 'classic', bg: ['#261C18', '#1A120F'], pat: 'rays', bdr: 'gold', motif: 'deco', acc: ['#D4AF6A', '#8D6E63'], darkText: false, slotRadius: 4 },
    { id: 'charcoal-matte', name: 'Charcoal', cat: 'classic', bg: ['#2B2D35', '#1E2026'], pat: 'grid', bdr: 'cyber-edge', motif: 'none', acc: ['#8B93A8', '#E0E4EE'], darkText: false, slotRadius: 2 },
    { id: 'warm-sand', name: 'Warm Sand', cat: 'classic', bg: ['#F7EFE2', '#EADBC6'], pat: 'terrazzo', bdr: 'double', motif: 'leaves', acc: ['#C68B59', '#7D5A50'], darkText: true, slotRadius: 10 },
    { id: 'mist-blue', name: 'Mist Blue', cat: 'classic', bg: ['#EEF5FB', '#DCE9F5'], pat: 'waves', bdr: 'lace', motif: 'clouds', acc: ['#6C91B8', '#3B5D80'], darkText: true, slotRadius: 8 },
    { id: 'lavender-mist', name: 'Lavender Mist', cat: 'classic', bg: ['#F5F0FF', '#E8DEFF'], pat: 'constellation', bdr: 'lace', motif: 'sparkles', acc: ['#7B5CFF', '#B8A4FF'], darkText: true, slotRadius: 16 },
    { id: 'mint-cream', name: 'Mint Cream', cat: 'classic', bg: ['#EEFCF7', '#D7F7EC'], pat: 'drip', bdr: 'double', motif: 'bubbles', acc: ['#2ED9C3', '#159888'], darkText: true, slotRadius: 14 },
    { id: 'peach-fuzz', name: 'Peach Fuzz', cat: 'classic', bg: ['#FFF2EB', '#FFE0D1'], pat: 'rays', bdr: 'lace', motif: 'blossoms', acc: ['#FF9671', '#E06C47'], darkText: true, slotRadius: 14 },
    { id: 'gallery-frame', name: 'Art Gallery', cat: 'classic', bg: ['#FFFFFF', '#F7F7F9'], pat: 'bevel', bdr: 'check-edge', motif: 'deco', acc: ['#24123A', '#D0D0DA'], darkText: true, slotRadius: 0 },
    { id: 'editorial-serif', name: 'Editorial', cat: 'classic', bg: ['#FAF9F5', '#F0EEE6'], pat: 'stripes', bdr: 'double', motif: 'deco', acc: ['#1F1E1C', '#9E9B92'], darkText: true, slotRadius: 0 },
    { id: 'polaroid-noir', name: 'Noir Instant', cat: 'classic', bg: ['#19191D', '#101014'], pat: 'constellation', bdr: 'chrome', motif: 'sparkles', acc: ['#E6E6EE', '#555562'], darkText: false, slotRadius: 2 },
    { id: 'vintage-kraft', name: 'Kraft Paper', cat: 'classic', bg: ['#D9BC97', '#C9A87E'], pat: 'terrazzo', bdr: 'dashed', motif: 'leaves', acc: ['#5C4228', '#FFF7F2'], darkText: true, slotRadius: 6 },
    { id: 'silver-lining', name: 'Silver Lining', cat: 'classic', bg: ['#F2F4F8', '#DFE4EE'], pat: 'rays', bdr: 'chrome', motif: 'sparkles', acc: ['#7C879E', '#FFFFFF'], darkText: true, slotRadius: 10 },
    { id: 'terracotta', name: 'Terracotta', cat: 'classic', bg: ['#F7E6DF', '#EDD1C6'], pat: 'waves', bdr: 'double', motif: 'leaves', acc: ['#C45B3E', '#8F3922'], darkText: true, slotRadius: 12 },
    { id: 'oat-milk', name: 'Oat Milk', cat: 'classic', bg: ['#F9F5EB', '#EFE7D6'], pat: 'drip', bdr: 'dashed', motif: 'hearts', acc: ['#A68A64', '#FF9671'], darkText: true, slotRadius: 16 },

    // Neon & Cyber (17)
    { id: 'cyber-purple', name: 'Cyber Purple', cat: 'neon', bg: ['#1A0938', '#2E1163'], pat: 'grid', bdr: 'cyber-edge', motif: 'lightning', acc: ['#B975FF', '#2ED9C3'], darkText: false, slotRadius: 12 },
    { id: 'laser-lime', name: 'Laser Lime', cat: 'neon', bg: ['#0B1712', '#132A1F'], pat: 'rays', bdr: 'cyber-edge', motif: 'lightning', acc: ['#7CFF6B', '#2ED9C3'], darkText: false, slotRadius: 10 },
    { id: 'vaporwave', name: 'Vaporwave', cat: 'neon', bg: ['#FF71CE', '#01CDFE'], pat: 'grid', bdr: 'prism', motif: 'stars', acc: ['#05FFA1', '#B967FF'], darkText: false, slotRadius: 14 },
    { id: 'synthwave-sun', name: 'Synthwave', cat: 'neon', bg: ['#230B3B', '#6A1456'], pat: 'rays', bdr: 'neon', motif: 'stars', acc: ['#FF4F8B', '#FFD23F'], darkText: false, slotRadius: 12 },
    { id: 'electric-blue', name: 'Electric Blue', cat: 'neon', bg: ['#071330', '#0D2359'], pat: 'constellation', bdr: 'cyber-edge', motif: 'lightning', acc: ['#33C3FF', '#FFD23F'], darkText: false, slotRadius: 12 },
    { id: 'plasma-pink', name: 'Plasma Pink', cat: 'neon', bg: ['#2B0820', '#4A0C36'], pat: 'drip', bdr: 'neon', motif: 'hearts', acc: ['#FF4F8B', '#FF9671'], darkText: false, slotRadius: 16 },
    { id: 'matrix-grid', name: 'Matrix Grid', cat: 'neon', bg: ['#05140A', '#0A2412'], pat: 'pixel', bdr: 'cyber-edge', motif: 'none', acc: ['#00FF88', '#00CC6A'], darkText: false, slotRadius: 4 },
    { id: 'arcade-amber', name: 'Arcade Amber', cat: 'neon', bg: ['#1F1206', '#331D08'], pat: 'pixel', bdr: 'check-edge', motif: 'stars', acc: ['#FFB830', '#FF4F8B'], darkText: false, slotRadius: 2 },
    { id: 'cyber-cyan', name: 'Cyber Cyan', cat: 'neon', bg: ['#072026', '#0D3842'], pat: 'grid', bdr: 'cyber-edge', motif: 'sparkles', acc: ['#2ED9C3', '#7B5CFF'], darkText: false, slotRadius: 12 },
    { id: 'ultraviolet', name: 'Ultraviolet', cat: 'neon', bg: ['#180638', '#390C7A'], pat: 'constellation', bdr: 'neon', motif: 'moons', acc: ['#D65DB1', '#FFD23F'], darkText: false, slotRadius: 14 },
    { id: 'midnight-chrome', name: 'Dark Chrome', cat: 'neon', bg: ['#181B24', '#2C3242'], pat: 'diagonal', bdr: 'chrome', motif: 'deco', acc: ['#E4EBFF', '#7B5CFF'], darkText: false, slotRadius: 14 },
    { id: 'glitch-pop', name: 'Glitch Pop', cat: 'neon', bg: ['#120822', '#1C0D36'], pat: 'pixel', bdr: 'prism', motif: 'lightning', acc: ['#FF4F8B', '#2ED9C3'], darkText: false, slotRadius: 4 },
    { id: 'laser-tag', name: 'Laser Tag', cat: 'neon', bg: ['#0A0A14', '#16162A'], pat: 'rays', bdr: 'cyber-edge', motif: 'stars', acc: ['#FF3366', '#33FFCC'], darkText: false, slotRadius: 10 },
    { id: 'hyper-aqua', name: 'Hyper Aqua', cat: 'neon', bg: ['#09262B', '#11454E'], pat: 'waves', bdr: 'neon', motif: 'bubbles', acc: ['#2ED9C3', '#FFD23F'], darkText: false, slotRadius: 16 },
    { id: 'neon-peach', name: 'Neon Peach', cat: 'neon', bg: ['#2A1116', '#471B22'], pat: 'drip', bdr: 'neon', motif: 'sparkles', acc: ['#FF9671', '#FFD23F'], darkText: false, slotRadius: 14 },
    { id: 'rave-strobe', name: 'Rave Strobe', cat: 'neon', bg: ['#140C24', '#231442'], pat: 'confetti', bdr: 'prism', motif: 'music', acc: ['#FF4F8B', '#2ED9C3'], darkText: false, slotRadius: 12 },
    { id: 'holo-dark', name: 'Prism Night', cat: 'neon', bg: ['#19142B', '#2A2247'], pat: 'constellation', bdr: 'prism', motif: 'stars', acc: ['#FF8CD4', '#6BF2E1'], darkText: false, slotRadius: 16 },

    // Cute & Floral (18)
    { id: 'cherry-blossom', name: 'Sakura', cat: 'cute', bg: ['#FFF0F6', '#FFD9E8'], pat: 'dots', bdr: 'lace', motif: 'blossoms', acc: ['#FF6B9D', '#FFB3C9'], darkText: true, slotRadius: 18 },
    { id: 'lavender-field', name: 'Lavender', cat: 'cute', bg: ['#F3EBFF', '#E2D1FF'], pat: 'constellation', bdr: 'lace', motif: 'blossoms', acc: ['#7B5CFF', '#B69CFF'], darkText: true, slotRadius: 18 },
    { id: 'strawberry-milk', name: 'Berry Milk', cat: 'cute', bg: ['#FFE8F0', '#FFD2E2'], pat: 'drip', bdr: 'lace', motif: 'cherries', acc: ['#FF4F8B', '#2ED9C3'], darkText: true, slotRadius: 18 },
    { id: 'daisy-meadow', name: 'Daisy Meadow', cat: 'cute', bg: ['#F2FBE8', '#E2F5CC'], pat: 'gingham', bdr: 'lace', motif: 'blossoms', acc: ['#75A463', '#FFD23F'], darkText: true, slotRadius: 16 },
    { id: 'butterfly-dream', name: 'Butterfly', cat: 'cute', bg: ['#F8EEFF', '#E4F7FF'], pat: 'sparkles', bdr: 'prism', motif: 'butterflies', acc: ['#7B5CFF', '#FF4F8B'], darkText: true, slotRadius: 18 },
    { id: 'peach-blossom', name: 'Peach Bloom', cat: 'cute', bg: ['#FFF1E8', '#FFDCCB'], pat: 'waves', bdr: 'lace', motif: 'blossoms', acc: ['#FF9671', '#FF4F8B'], darkText: true, slotRadius: 18 },
    { id: 'rose-quartz', name: 'Rose Quartz', cat: 'cute', bg: ['#FCE9F1', '#F7D2E2'], pat: 'marble', bdr: 'gold', motif: 'hearts', acc: ['#E87A9F', '#D4AF6A'], darkText: true, slotRadius: 14 },
    { id: 'bunny-pastel', name: 'Pastel Bunny', cat: 'cute', bg: ['#FFF5F9', '#EAE2FF'], pat: 'hearts', bdr: 'lace', motif: 'bows', acc: ['#FF4F8B', '#7B5CFF'], darkText: true, slotRadius: 20 },
    { id: 'kawaii-bow', name: 'Ribbon Bow', cat: 'cute', bg: ['#FFF0F5', '#FFE3EE'], pat: 'stripes', bdr: 'lace', motif: 'bows', acc: ['#FF4F8B', '#FF9671'], darkText: true, slotRadius: 18 },
    { id: 'cotton-candy', name: 'Cotton Candy', cat: 'cute', bg: ['#FFD9EE', '#D4F5FF'], pat: 'drip', bdr: 'prism', motif: 'clouds', acc: ['#FF4F8B', '#2ED9C3'], darkText: true, slotRadius: 20 },
    { id: 'lemon-drop', name: 'Lemon Drop', cat: 'cute', bg: ['#FFFBE0', '#FFF2A6'], pat: 'gingham', bdr: 'lace', motif: 'blossoms', acc: ['#FFB703', '#2ED9C3'], darkText: true, slotRadius: 16 },
    { id: 'honeybee', name: 'Honeybee', cat: 'cute', bg: ['#FFF7D6', '#FFEAA1'], pat: 'drip', bdr: 'dashed', motif: 'hearts', acc: ['#FFB703', '#24123A'], darkText: true, slotRadius: 16 },
    { id: 'matcha-latte', name: 'Matcha Cream', cat: 'cute', bg: ['#EFF7EA', '#DCECD2'], pat: 'drip', bdr: 'double', motif: 'leaves', acc: ['#75A463', '#FFF7F2'], darkText: true, slotRadius: 14 },
    { id: 'blueberry-sky', name: 'Blueberry', cat: 'cute', bg: ['#EAF3FF', '#D4E6FF'], pat: 'constellation', bdr: 'lace', motif: 'clouds', acc: ['#5B7BFF', '#FFD23F'], darkText: true, slotRadius: 18 },
    { id: 'tulip-patch', name: 'Tulip Patch', cat: 'cute', bg: ['#FFF3F0', '#E8F8EE'], pat: 'stripes', bdr: 'lace', motif: 'blossoms', acc: ['#FF4F8B', '#2ED9C3'], darkText: true, slotRadius: 16 },
    { id: 'fairy-dust', name: 'Fairy Dust', cat: 'cute', bg: ['#F7EBFF', '#FFE6F4'], pat: 'constellation', bdr: 'prism', motif: 'sparkles', acc: ['#7B5CFF', '#FFD23F'], darkText: true, slotRadius: 20 },
    { id: 'dreamy-swan', name: 'Dreamy Swan', cat: 'cute', bg: ['#F5FAFF', '#FFEFF7'], pat: 'stars', bdr: 'gold', motif: 'crown', acc: ['#7B5CFF', '#FFD23F'], darkText: true, slotRadius: 18 },
    { id: 'sweet-macaron', name: 'Macaron', cat: 'cute', bg: ['#FFE8F2', '#E5FFF7'], pat: 'drip', bdr: 'lace', motif: 'bows', acc: ['#FF4F8B', '#2ED9C3'], darkText: true, slotRadius: 20 },

    // Retro & Pop (17)
    { id: 'groovy-70s', name: 'Groovy 70s', cat: 'retro', bg: ['#FFF1D6', '#FFE2B8'], pat: 'rays', bdr: 'ink', motif: 'blossoms', acc: ['#FF6B35', '#7B5CFF'], darkText: true, slotRadius: 18 },
    { id: 'pop-art-cyan', name: 'Pop Art Cyan', cat: 'retro', bg: ['#2ED9C3', '#1BC2AC'], pat: 'halftone', bdr: 'check-edge', motif: 'stars', acc: ['#FFD23F', '#FF4F8B'], darkText: true, slotRadius: 6 },
    { id: 'comic-red', name: 'Hero Comic', cat: 'retro', bg: ['#FF4F8B', '#E83673'], pat: 'rays', bdr: 'ink', motif: 'lightning', acc: ['#FFD23F', '#24123A'], darkText: false, slotRadius: 6 },
    { id: 'cassette-tape', name: 'Mixtape 90s', cat: 'retro', bg: ['#24123A', '#351B54'], pat: 'stripes', bdr: 'check-edge', motif: 'music', acc: ['#FF9671', '#2ED9C3'], darkText: false, slotRadius: 8 },
    { id: 'vinyl-record', name: 'Vinyl Club', cat: 'retro', bg: ['#1B1921', '#2B2736'], pat: 'rays', bdr: 'double', motif: 'music', acc: ['#FF4F8B', '#FFD23F'], darkText: false, slotRadius: 10 },
    { id: 'diner-mint', name: 'Retro Diner', cat: 'retro', bg: ['#D7FAF2', '#BFF5E8'], pat: 'check', bdr: 'check-edge', motif: 'cherries', acc: ['#FF4F8B', '#24123A'], darkText: true, slotRadius: 12 },
    { id: 'roller-rink', name: 'Roller Rink', cat: 'retro', bg: ['#FFE4F2', '#FFF4C4'], pat: 'diagonal', bdr: 'prism', motif: 'stars', acc: ['#7B5CFF', '#FF4F8B'], darkText: true, slotRadius: 14 },
    { id: 'rainbow-stripe', name: '80s Rainbow', cat: 'retro', bg: ['#FFF7F2', '#FFEFEF'], pat: 'rays', bdr: 'prism', motif: 'stars', acc: ['#FF4F8B', '#2ED9C3'], darkText: true, slotRadius: 12 },
    { id: 'zebra-pop', name: 'Zebra Pop', cat: 'retro', bg: ['#FFFFFF', '#F3F3F8'], pat: 'diagonal', bdr: 'check-edge', motif: 'hearts', acc: ['#24123A', '#FF4F8B'], darkText: true, slotRadius: 8 },
    { id: 'terrazzo-cream', name: 'Terrazzo', cat: 'retro', bg: ['#FBF6EE', '#F4EBDD'], pat: 'terrazzo', bdr: 'double', motif: 'deco', acc: ['#FF4F8B', '#2ED9C3'], darkText: true, slotRadius: 12 },
    { id: 'terrazzo-plum', name: 'Plum Terrazzo', cat: 'retro', bg: ['#2A1645', '#1E0E33'], pat: 'terrazzo', bdr: 'gold', motif: 'deco', acc: ['#FFD23F', '#2ED9C3'], darkText: false, slotRadius: 12 },
    { id: 'memphis-90s', name: 'Memphis 90s', cat: 'retro', bg: ['#FFF6D9', '#E8FBF8'], pat: 'confetti', bdr: 'check-edge', motif: 'lightning', acc: ['#7B5CFF', '#FF4F8B'], darkText: true, slotRadius: 8 },
    { id: 'blueprint-draft', name: 'Blueprint', cat: 'retro', bg: ['#123A7A', '#0D2B5C'], pat: 'grid', bdr: 'cyber-edge', motif: 'none', acc: ['#FFFFFF', '#87BFFF'], darkText: false, slotRadius: 2 },
    { id: 'graph-paper', name: 'Notebook', cat: 'retro', bg: ['#FFFFFF', '#F7FAFF'], pat: 'grid', bdr: 'ink', motif: 'stars', acc: ['#7B5CFF', '#FF4F8B'], darkText: true, slotRadius: 6 },
    { id: 'postage-airmail', name: 'Airmail Stamp', cat: 'retro', bg: ['#FCF8F0', '#F5EFE4'], pat: 'stamp', bdr: 'dashed', motif: 'hearts', acc: ['#FF4F8B', '#3B6FD8'], darkText: true, slotRadius: 4 },
    { id: 'cinema-marquee', name: 'Cinema', cat: 'retro', bg: ['#2B0A16', '#451123'], pat: 'rays', bdr: 'gold', motif: 'stars', acc: ['#FFD23F', '#FFF7F2'], darkText: false, slotRadius: 6 },
    { id: 'kodak-gold', name: 'Warm Film', cat: 'retro', bg: ['#FFD23F', '#FFB627'], pat: 'film', bdr: 'ink', motif: 'none', acc: ['#24123A', '#FF4F8B'], darkText: true, slotRadius: 4 },

    // Party & Luxe (16)
    { id: 'champagne-toast', name: 'Champagne', cat: 'party', bg: ['#FDF6EA', '#F5E7CE'], pat: 'constellation', bdr: 'gold', motif: 'deco', acc: ['#D4AF6A', '#FFD23F'], darkText: true, slotRadius: 10 },
    { id: 'rose-gold', name: 'Rose Gold', cat: 'party', bg: ['#FCEEEB', '#F5D5CE'], pat: 'sparkles', bdr: 'gold', motif: 'deco', acc: ['#C97D6E', '#E8B4A8'], darkText: true, slotRadius: 12 },
    { id: 'emerald-gala', name: 'Emerald Gala', cat: 'party', bg: ['#0D3326', '#154D3A'], pat: 'rays', bdr: 'gold', motif: 'deco', acc: ['#D4AF6A', '#2ED9C3'], darkText: false, slotRadius: 8 },
    { id: 'ruby-velvet', name: 'Ruby Velvet', cat: 'party', bg: ['#4A0B24', '#6E1236'], pat: 'hearts', bdr: 'gold', motif: 'crown', acc: ['#FFD23F', '#FF4F8B'], darkText: false, slotRadius: 10 },
    { id: 'sapphire-night', name: 'Sapphire Gala', cat: 'party', bg: ['#0D1942', '#172C6E'], pat: 'constellation', bdr: 'gold', motif: 'moons', acc: ['#FFD23F', '#8AB4FF'], darkText: false, slotRadius: 10 },
    { id: 'graduation-gold', name: 'Class Gold', cat: 'party', bg: ['#1B1829', '#2A2540'], pat: 'confetti', bdr: 'gold', motif: 'deco', acc: ['#FFD23F', '#FFFFFF'], darkText: false, slotRadius: 8 },
    { id: 'confetti-blast', name: 'Confetti Pop', cat: 'party', bg: ['#FFF7F2', '#FFE8F2'], pat: 'confetti', bdr: 'prism', motif: 'balloons', acc: ['#FF4F8B', '#2ED9C3'], darkText: true, slotRadius: 16 },
    { id: 'sparkler-eve', name: 'New Year Eve', cat: 'party', bg: ['#120E24', '#1F183D'], pat: 'rays', bdr: 'gold', motif: 'sparkles', acc: ['#FFD23F', '#FF4F8B'], darkText: false, slotRadius: 12 },
    { id: 'summer-citrus', name: 'Summer Citrus', cat: 'party', bg: ['#FFF6D6', '#FFE1B5'], pat: 'drip', bdr: 'lace', motif: 'bubbles', acc: ['#FF9671', '#FFD23F'], darkText: true, slotRadius: 18 },
    { id: 'tropical-palm', name: 'Tropical', cat: 'party', bg: ['#E6FFF7', '#FFF3D6'], pat: 'waves', bdr: 'double', motif: 'leaves', acc: ['#2ED9C3', '#FF4F8B'], darkText: true, slotRadius: 16 },
    { id: 'sunset-sorbet', name: 'Sorbet', cat: 'party', bg: ['#FFE0E9', '#FFE8C8'], pat: 'drip', bdr: 'prism', motif: 'sparkles', acc: ['#FF4F8B', '#FF9671'], darkText: true, slotRadius: 18 },
    { id: 'winter-frost', name: 'Winter Frost', cat: 'party', bg: ['#EAF7FF', '#D6ECFA'], pat: 'constellation', bdr: 'lace', motif: 'stars', acc: ['#5BA4E6', '#FFFFFF'], darkText: true, slotRadius: 14 },
    { id: 'autumn-maple', name: 'Autumn Glow', cat: 'party', bg: ['#FBF0E4', '#F5DEC4'], pat: 'tartan', bdr: 'double', motif: 'leaves', acc: ['#D46A34', '#A84420'], darkText: true, slotRadius: 10 },
    { id: 'midnight-fireworks', name: 'Fireworks', cat: 'party', bg: ['#100B26', '#1C1442'], pat: 'rays', bdr: 'neon', motif: 'sparkles', acc: ['#FFD23F', '#FF4F8B'], darkText: false, slotRadius: 14 },
    { id: 'royal-crown', name: 'Royal Crown', cat: 'party', bg: ['#2D134D', '#441C73'], pat: 'dots', bdr: 'gold', motif: 'crown', acc: ['#FFD23F', '#FF4F8B'], darkText: false, slotRadius: 12 },
    { id: 'rainbow-pride', name: 'Prism Party', cat: 'party', bg: ['#FFF7F2', '#F2ECFF'], pat: 'stripes', bdr: 'prism', motif: 'hearts', acc: ['#FF4F8B', '#7B5CFF'], darkText: true, slotRadius: 16 }
  ];

  const FRAMES = [...BESPOKE_FRAMES, ...THEMED_FRAME_SPECS];
  const FRAME_SPEC_MAP = new Map(THEMED_FRAME_SPECS.map(s => [s.id, s]));

  const FILTERS = [
    { id: 'original', name: 'Original', swatch: 'linear-gradient(135deg, #FF4F8B, #2ED9C3)' },
    { id: 'bw', name: 'Black & White', swatch: 'linear-gradient(135deg, #1E1E24, #D9D9E2)' },
    { id: 'sepia', name: 'Sepia', swatch: 'linear-gradient(135deg, #704214, #D9B382)' },
    { id: 'vintage', name: 'Vintage', swatch: 'linear-gradient(135deg, #B5694D, #F3D19C)' },
    { id: 'warm', name: 'Warm', swatch: 'linear-gradient(135deg, #FF6B4A, #FFD23F)' },
    { id: 'cool', name: 'Cool', swatch: 'linear-gradient(135deg, #2ED9C3, #5B7BFF)' },
    { id: 'soft-glow', name: 'Soft Glow', swatch: 'linear-gradient(135deg, #FFB8D8, #FFF7F2)' },
    { id: 'high-contrast', name: 'High Contrast', swatch: 'linear-gradient(135deg, #120624, #FF4F8B)' }
  ];

  const STICKERS = [
    { id: 'heart-pink', label: 'Pink Heart' },
    { id: 'sparkle-gold', label: 'Gold Sparkles' },
    { id: 'star-burst', label: 'Sunny Star' },
    { id: 'crown', label: 'Crown' },
    { id: 'sunglasses', label: 'Cool Shades' },
    { id: 'bow', label: 'Pink Bow' },
    { id: 'badge-omg', label: 'OMG Bubble' },
    { id: 'badge-slay', label: 'SLAY Badge' },
    { id: 'badge-xoxo', label: 'XOXO Stamp' },
    { id: 'badge-cutie', label: 'CUTIE Tag' },
    { id: 'badge-cheers', label: 'CHEERS Burst' },
    { id: 'badge-100', label: '100 Percent' },
    { id: 'rainbow', label: 'Rainbow' },
    { id: 'lightning', label: 'Lightning Bolt' },
    { id: 'butterfly', label: 'Butterfly' },
    { id: 'flower', label: 'Daisy Flower' },
    { id: 'cherry', label: 'Cherries' },
    { id: 'boba', label: 'Boba Tea' },
    { id: 'disco', label: 'Disco Ball' },
    { id: 'music', label: 'Music Notes' },
    { id: 'paw', label: 'Paw Print' },
    { id: 'halo', label: 'Angel Halo' },
    { id: 'horns', label: 'Playful Horns' },
    { id: 'blush', label: 'Rosy Blush' },
    { id: 'party-hat', label: 'Party Hat' },
    { id: 'balloon', label: 'Balloon' },
    { id: 'camera', label: 'Mini Camera' },
    { id: 'kiss', label: 'Kiss Mark' }
  ];

  const CAPTION_FONTS = [
    { id: 'fredoka', name: 'Playful', stack: "'Fredoka', ui-rounded, system-ui, sans-serif" },
    { id: 'nunito', name: 'Clean', stack: "'Nunito', system-ui, sans-serif" },
    { id: 'caveat', name: 'Handwritten', stack: "'Caveat', 'Brush Script MT', cursive" },
    { id: 'playfair', name: 'Editorial', stack: "'Playfair Display', Georgia, serif" }
  ];

  const CAPTION_COLORS = [
    { id: 'auto', name: 'Auto', value: 'auto' },
    { id: 'plum', name: 'Deep Plum', value: '#24123A' },
    { id: 'cream', name: 'Cream', value: '#FFF7F2' },
    { id: 'pink', name: 'Hot Pink', value: '#FF4F8B' },
    { id: 'violet', name: 'Violet', value: '#7B5CFF' },
    { id: 'yellow', name: 'Sunny Yellow', value: '#FFD23F' },
    { id: 'aqua', name: 'Aqua', value: '#2ED9C3' },
    { id: 'peach', name: 'Peach', value: '#FF9671' }
  ];

  const POSE_PROMPTS = [
    'Big smile!',
    'Silly face!',
    'Peace sign!',
    'Strike a pose!',
    'Finger hearts!',
    'Wink & grin!'
  ];

  /* =========================================================================
     2. APPLICATION STATE & HISTORY
     ========================================================================= */

  const state = {
    screen: 'home',
    theme: 'light',
    layoutId: 'strip-3',
    frameId: 'classic-white',
    frameCategory: 'all',
    frameQuery: '',
    timerSec: 3,
    facingMode: 'user',
    deviceIndex: 0,
    videoDevices: [],
    mirrored: true,
    muted: false,
    photos: [],
    retakeTargetIndex: null,
    capturing: false,
    sequenceActive: false,
    sequencePaused: false,
    stream: null,
    filterId: 'original',
    filterIntensity: 100,
    stickers: [],
    selectedStickerUid: null,
    caption: '',
    captionFont: 'fredoka',
    captionColor: 'auto',
    showDate: true
  };

  const history = {
    stack: [],
    index: -1
  };

  const filteredPhotoCache = new Map();
  const samplePhotoSets = [];
  let nextStickerUid = 1;
  let countdownAbort = null;
  let confirmResolve = null;
  let toastTimer = null;

  /* =========================================================================
     3. DOM REFERENCES & UTILITIES
     ========================================================================= */

  const $ = (id) => document.getElementById(id);

  const dom = {
    progressNav: $('progress-nav'),
    themeToggleBtn: $('theme-toggle-btn'),
    themeIconSun: $('theme-icon-sun'),
    themeIconMoon: $('theme-icon-moon'),
    screens: {
      home: $('screen-home'),
      setup: $('screen-setup'),
      camera: $('screen-camera'),
      studio: $('screen-studio'),
      final: $('screen-final')
    },
    setupLayoutsGrid: $('setup-layouts-grid'),
    setupFramesGrid: $('setup-frames-grid'),
    setupTimerRow: $('setup-timer-row'),
    setupPreviewCanvas: $('setup-preview-canvas'),
    setupSummaryText: $('setup-summary-text'),
    setupFrameCountBadge: $('setup-frame-count-badge'),
    setupFrameCats: $('setup-frame-cats'),
    studioFrameCats: $('studio-frame-cats'),
    setupFrameSearch: $('setup-frame-search'),
    studioFrameSearch: $('studio-frame-search'),
    setupRandomFrameBtn: $('setup-random-frame-btn'),
    studioRandomFrameBtn: $('studio-random-frame-btn'),
    cameraVideo: $('camera-video'),
    cameraViewport: $('camera-viewport'),
    cropGuideBox: $('crop-guide-box'),
    shotCounterPill: $('shot-counter-pill'),
    posePromptPill: $('pose-prompt-pill'),
    countdownOverlay: $('countdown-overlay'),
    countdownArc: $('countdown-arc'),
    countdownNumber: $('countdown-number'),
    flashOverlay: $('flash-overlay'),
    cameraStateOverlay: $('camera-state-overlay'),
    camStateEmoji: $('cam-state-emoji'),
    camStateTitle: $('cam-state-title'),
    camStateDesc: $('cam-state-desc'),
    camStateActionBtn: $('cam-state-action-btn'),
    camStateCancelBtn: $('cam-state-cancel-btn'),
    camSwitchBtn: $('cam-switch-btn'),
    camMirrorBtn: $('cam-mirror-btn'),
    camMuteBtn: $('cam-mute-btn'),
    muteIconOn: $('mute-icon-on'),
    muteIconOff: $('mute-icon-off'),
    camCancelSeqBtn: $('cam-cancel-seq-btn'),
    shutterBtn: $('shutter-btn'),
    camTimerReadout: $('cam-timer-readout'),
    shotsGrid: $('shots-grid'),
    camRetakeAllBtn: $('cam-retake-all-btn'),
    cameraDoneBtn: $('camera-done-btn'),
    cameraSubStatus: $('camera-sub-status'),
    studioCanvas: $('studio-canvas'),
    studioResPill: $('studio-res-pill'),
    studioFramesGrid: $('studio-frames-grid'),
    filtersGrid: $('filters-grid'),
    filterIntensity: $('filter-intensity'),
    filterIntensityVal: $('filter-intensity-val'),
    stickersGrid: $('stickers-grid'),
    stickerInspector: $('sticker-inspector'),
    captionInput: $('caption-input'),
    captionCount: $('caption-count'),
    captionFontsGrid: $('caption-fonts-grid'),
    captionColorsRow: $('caption-colors-row'),
    showDateToggle: $('show-date-toggle'),
    studioUndoBtn: $('studio-undo-btn'),
    studioRedoBtn: $('studio-redo-btn'),
    finalCanvas: $('final-canvas'),
    printerStripWrap: $('printer-strip-wrap'),
    confettiLayer: $('confetti-layer'),
    downloadBtnLabel: $('download-btn-label'),
    saveStatusText: $('save-status-text'),
    confirmModal: $('confirm-modal'),
    confirmTitle: $('confirm-title'),
    confirmDesc: $('confirm-desc'),
    confirmCancelBtn: $('confirm-cancel-btn'),
    confirmOkBtn: $('confirm-ok-btn'),
    toast: $('toast'),
    srAnnouncer: $('sr-announcer')
  };

  function getLayout(id = state.layoutId) {
    return LAYOUTS.find(l => l.id === id) || LAYOUTS[1];
  }

  function getFrame(id = state.frameId) {
    return FRAMES.find(f => f.id === id) || FRAMES[0];
  }

  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.remove('show'), 2800);
  }

  function announceSR(msg) {
    dom.srAnnouncer.textContent = '';
    requestAnimationFrame(() => {
      dom.srAnnouncer.textContent = msg;
    });
  }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function askConfirm(title, desc, okLabel = 'Yes, Clear Photos') {
    return new Promise((resolve) => {
      confirmResolve = resolve;
      dom.confirmTitle.textContent = title;
      dom.confirmDesc.textContent = desc;
      dom.confirmOkBtn.textContent = okLabel;
      dom.confirmModal.classList.add('open');
      dom.confirmCancelBtn.focus();
    });
  }

  dom.confirmCancelBtn.addEventListener('click', () => {
    dom.confirmModal.classList.remove('open');
    if (confirmResolve) { confirmResolve(false); confirmResolve = null; }
  });

  dom.confirmOkBtn.addEventListener('click', () => {
    dom.confirmModal.classList.remove('open');
    if (confirmResolve) { confirmResolve(true); confirmResolve = null; }
  });

  dom.confirmModal.addEventListener('click', (e) => {
    if (e.target === dom.confirmModal) {
      dom.confirmModal.classList.remove('open');
      if (confirmResolve) { confirmResolve(false); confirmResolve = null; }
    }
  });

  /* =========================================================================
     4. WEB AUDIO SOUND SYNTHESIZER (NO EXTERNAL AUDIO FILES)
     ========================================================================= */

  const SoundFX = (() => {
    let ctx = null;
    function getCtx() {
      if (state.muted) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }
    return {
      beep(freq = 784, dur = 0.11) {
        const c = getCtx();
        if (!c) return;
        const now = c.currentTime;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.2, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
      },
      shutter() {
        const c = getCtx();
        if (!c) return;
        const now = c.currentTime;
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(60, now + 0.07);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(now);
        osc.stop(now + 0.09);

        const len = Math.floor(c.sampleRate * 0.06);
        const buf = c.createBuffer(1, len, c.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
        }
        const src = c.createBufferSource();
        src.buffer = buf;
        const filter = c.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 2400;
        const ng = c.createGain();
        ng.gain.value = 0.25;
        src.connect(filter);
        filter.connect(ng);
        ng.connect(c.destination);
        src.start(now);
      },
      fanfare() {
        const c = getCtx();
        if (!c) return;
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          setTimeout(() => this.beep(freq, 0.16), idx * 90);
        });
      }
    };
  })();

  /* =========================================================================
     5. THEME MANAGEMENT
     ========================================================================= */

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    dom.themeIconSun.hidden = !isDark;
    dom.themeIconMoon.hidden = isDark;
    dom.themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    try { localStorage.setItem('flashbloom-theme', theme); } catch (_) {}
  }

  (() => {
    let saved = null;
    try { saved = localStorage.getItem('flashbloom-theme'); } catch (_) {}
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  })();

  dom.themeToggleBtn.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  /* =========================================================================
     6. SAFARI-SAFE PIXEL FILTER ENGINE
     ========================================================================= */

  function clampByte(v) {
    return v < 0 ? 0 : v > 255 ? 255 : v;
  }

  function getFilteredPhoto(rawCanvas, slotIndex, filterId, intensityPct) {
    if (!rawCanvas) return null;
    const intensity = Math.max(0, Math.min(1, intensityPct / 100));
    if (filterId === 'original' || intensity === 0) return rawCanvas;

    const key = `${slotIndex}|${rawCanvas.width}x${rawCanvas.height}|${filterId}|${Math.round(intensity * 100)}`;
    if (filteredPhotoCache.has(key)) return filteredPhotoCache.get(key);

    const out = document.createElement('canvas');
    out.width = rawCanvas.width;
    out.height = rawCanvas.height;
    const ctx = out.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(rawCanvas, 0, 0);

    if (filterId === 'soft-glow') {
      const glowCanvas = document.createElement('canvas');
      const gw = Math.max(24, Math.round(out.width / 10));
      const gh = Math.max(24, Math.round(out.height / 10));
      glowCanvas.width = gw;
      glowCanvas.height = gh;
      const gctx = glowCanvas.getContext('2d');
      gctx.drawImage(rawCanvas, 0, 0, gw, gh);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.52 * intensity;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(glowCanvas, 0, 0, out.width, out.height);
      ctx.restore();

      const img = ctx.getImageData(0, 0, out.width, out.height);
      const d = img.data;
      const lift = 10 * intensity;
      for (let i = 0; i < d.length; i += 4) {
        d[i] = clampByte(d[i] + lift);
        d[i + 1] = clampByte(d[i + 1] + lift * 0.8);
        d[i + 2] = clampByte(d[i + 2] + lift * 0.9);
      }
      ctx.putImageData(img, 0, 0);
    } else {
      const img = ctx.getImageData(0, 0, out.width, out.height);
      const d = img.data;
      const inv = 1 - intensity;

      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        let nr = r, ng = g, nb = b;

        if (filterId === 'bw') {
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const c = clampByte((lum - 128) * 1.12 + 128);
          nr = ng = nb = c;
        } else if (filterId === 'sepia') {
          nr = clampByte(0.393 * r + 0.769 * g + 0.189 * b);
          ng = clampByte(0.349 * r + 0.686 * g + 0.168 * b);
          nb = clampByte(0.272 * r + 0.534 * g + 0.131 * b);
        } else if (filterId === 'vintage') {
          const lum = 0.3 * r + 0.59 * g + 0.11 * b;
          nr = clampByte(r * 0.78 + lum * 0.22 + 22);
          ng = clampByte(g * 0.76 + lum * 0.24 + 16);
          nb = clampByte(b * 0.64 + lum * 0.26 + 8);
        } else if (filterId === 'warm') {
          nr = clampByte(r * 1.08 + 18);
          ng = clampByte(g * 1.02 + 6);
          nb = clampByte(b * 0.9 - 10);
        } else if (filterId === 'cool') {
          nr = clampByte(r * 0.9 - 8);
          ng = clampByte(g * 1.02 + 5);
          nb = clampByte(b * 1.1 + 18);
        } else if (filterId === 'high-contrast') {
          const factor = 1.55;
          nr = clampByte((r - 128) * factor + 128);
          ng = clampByte((g - 128) * factor + 128);
          nb = clampByte((b - 128) * factor + 128);
        }

        d[i] = clampByte(r * inv + nr * intensity);
        d[i + 1] = clampByte(g * inv + ng * intensity);
        d[i + 2] = clampByte(b * inv + nb * intensity);
      }

      ctx.putImageData(img, 0, 0);

      if (filterId === 'vintage') {
        ctx.save();
        const grad = ctx.createRadialGradient(
          out.width / 2, out.height / 2, out.width * 0.25,
          out.width / 2, out.height / 2, out.width * 0.78
        );
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, `rgba(42, 20, 12, ${0.38 * intensity})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, out.width, out.height);
        ctx.restore();
      }
    }

    if (filteredPhotoCache.size > 48) filteredPhotoCache.clear();
    filteredPhotoCache.set(key, out);
    return out;
  }

  /* =========================================================================
     7. CANVAS DRAWING HELPERS & 28 VECTOR STICKERS
     ========================================================================= */

  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawCoverImage(ctx, img, dx, dy, dw, dh) {
    const sw = img.width;
    const sh = img.height;
    const sRatio = sw / sh;
    const dRatio = dw / dh;
    let sx = 0, sy = 0, cropW = sw, cropH = sh;
    if (sRatio > dRatio) {
      cropW = sh * dRatio;
      sx = (sw - cropW) / 2;
    } else if (sRatio < dRatio) {
      cropH = sw / dRatio;
      sy = (sh - cropH) / 2;
    }
    ctx.drawImage(img, sx, sy, cropW, cropH, dx, dy, dw, dh);
  }

  function drawFourPointStar(ctx, cx, cy, rOuter, rInner) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      const a = (i * Math.PI) / 4 - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  function drawFivePointStar(ctx, cx, cy, rOuter, rInner) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  function drawHeartShape(ctx, cx, cy, size) {
    const s = size;
    ctx.beginPath();
    ctx.moveTo(cx, cy + s * 0.42);
    ctx.bezierCurveTo(cx - s * 0.65, cy + s * 0.02, cx - s * 0.62, cy - s * 0.52, cx, cy - s * 0.22);
    ctx.bezierCurveTo(cx + s * 0.62, cy - s * 0.52, cx + s * 0.65, cy + s * 0.02, cx, cy + s * 0.42);
    ctx.closePath();
  }

  function drawBlossom(ctx, cx, cy, r, petalColor, centerColor = '#FFD23F') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = petalColor;
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 5);
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.52, r * 0.34, r * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = centerColor;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSticker(ctx, type, cx, cy, size, rotation = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    const r = size / 2;

    switch (type) {
      case 'heart-pink': {
        ctx.fillStyle = '#FF4F8B';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = r * 0.12;
        drawHeartShape(ctx, 0, 0, size * 0.92);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.ellipse(-r * 0.32, -r * 0.22, r * 0.14, r * 0.08, -0.6, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'sparkle-gold': {
        ctx.fillStyle = '#FFD23F';
        ctx.strokeStyle = '#FF9671';
        ctx.lineWidth = r * 0.06;
        drawFourPointStar(ctx, -r * 0.1, 0, r * 0.78, r * 0.22);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#2ED9C3';
        drawFourPointStar(ctx, r * 0.55, -r * 0.45, r * 0.34, r * 0.1);
        ctx.fill();
        break;
      }
      case 'star-burst': {
        ctx.fillStyle = '#FFD23F';
        ctx.strokeStyle = '#24123A';
        ctx.lineWidth = r * 0.09;
        drawFivePointStar(ctx, 0, 0, r * 0.88, r * 0.42);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#24123A';
        ctx.beginPath();
        ctx.arc(-r * 0.16, -r * 0.05, r * 0.08, 0, Math.PI * 2);
        ctx.arc(r * 0.16, -r * 0.05, r * 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, r * 0.08, r * 0.14, 0.15, Math.PI - 0.15);
        ctx.stroke();
        break;
      }
      case 'crown': {
        ctx.fillStyle = '#FFD23F';
        ctx.strokeStyle = '#24123A';
        ctx.lineWidth = r * 0.08;
        ctx.beginPath();
        ctx.moveTo(-r * 0.75, r * 0.45);
        ctx.lineTo(-r * 0.82, -r * 0.35);
        ctx.lineTo(-r * 0.35, r * 0.05);
        ctx.lineTo(0, -r * 0.58);
        ctx.lineTo(r * 0.35, r * 0.05);
        ctx.lineTo(r * 0.82, -r * 0.35);
        ctx.lineTo(r * 0.75, r * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        [-r * 0.82, 0, r * 0.82].forEach((bx, idx) => {
          ctx.fillStyle = idx === 1 ? '#FF4F8B' : '#2ED9C3';
          ctx.beginPath();
          ctx.arc(bx, idx === 1 ? -r * 0.6 : -r * 0.37, r * 0.13, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
      }
      case 'sunglasses': {
        ctx.fillStyle = '#24123A';
        ctx.strokeStyle = '#FF4F8B';
        ctx.lineWidth = r * 0.1;
        roundRectPath(ctx, -r * 0.9, -r * 0.34, r * 0.78, r * 0.58, r * 0.16);
        ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.12, -r * 0.34, r * 0.78, r * 0.58, r * 0.16);
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-r * 0.12, -r * 0.12);
        ctx.lineTo(r * 0.12, -r * 0.12);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = r * 0.08;
        ctx.beginPath();
        ctx.moveTo(-r * 0.72, -r * 0.16); ctx.lineTo(-r * 0.46, r * 0.08);
        ctx.moveTo(r * 0.3, -r * 0.16); ctx.lineTo(r * 0.56, r * 0.08);
        ctx.stroke();
        break;
      }
      case 'bow': {
        ctx.fillStyle = '#FF4F8B';
        ctx.strokeStyle = '#FFF7F2';
        ctx.lineWidth = r * 0.07;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-r * 0.85, -r * 0.65, -r * 0.95, r * 0.55, 0, r * 0.08);
        ctx.bezierCurveTo(r * 0.95, r * 0.55, r * 0.85, -r * 0.65, 0, 0);
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-r * 0.1, r * 0.08); ctx.lineTo(-r * 0.45, r * 0.68); ctx.lineTo(-r * 0.16, r * 0.55); ctx.closePath();
        ctx.moveTo(r * 0.1, r * 0.08); ctx.lineTo(r * 0.45, r * 0.68); ctx.lineTo(r * 0.16, r * 0.55); ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FF9671';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        break;
      }
      case 'badge-omg':
      case 'badge-slay':
      case 'badge-xoxo':
      case 'badge-cutie':
      case 'badge-cheers':
      case 'badge-100': {
        const cfg = {
          'badge-omg': { text: 'OMG!', bg: '#FFD23F', fg: '#24123A', bd: '#24123A' },
          'badge-slay': { text: 'SLAY', bg: '#7B5CFF', fg: '#FFFFFF', bd: '#2ED9C3' },
          'badge-xoxo': { text: 'XOXO', bg: '#FF4F8B', fg: '#FFFFFF', bd: '#FFF7F2' },
          'badge-cutie': { text: 'CUTIE', bg: '#FF9671', fg: '#24123A', bd: '#FFF7F2' },
          'badge-cheers': { text: 'CHEERS!', bg: '#2ED9C3', fg: '#24123A', bd: '#24123A' },
          'badge-100': { text: '100%', bg: '#FF4F8B', fg: '#FFD23F', bd: '#24123A' }
        }[type];
        ctx.fillStyle = cfg.bg;
        ctx.strokeStyle = cfg.bd;
        ctx.lineWidth = r * 0.1;
        roundRectPath(ctx, -r * 0.92, -r * 0.46, r * 1.84, r * 0.92, r * 0.42);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = cfg.fg;
        ctx.font = `700 ${Math.round(r * 0.48)}px 'Fredoka', system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cfg.text, 0, r * 0.03);
        break;
      }
      case 'rainbow': {
        const colors = ['#FF4F8B', '#FF9671', '#FFD23F', '#2ED9C3', '#7B5CFF'];
        colors.forEach((c, idx) => {
          ctx.strokeStyle = c;
          ctx.lineWidth = r * 0.14;
          ctx.beginPath();
          ctx.arc(0, r * 0.28, r * (0.82 - idx * 0.13), Math.PI, 0);
          ctx.stroke();
        });
        ctx.fillStyle = '#FFFFFF';
        [-r * 0.65, r * 0.65].forEach(cxCloud => {
          ctx.beginPath();
          ctx.arc(cxCloud, r * 0.34, r * 0.24, 0, Math.PI * 2);
          ctx.arc(cxCloud - r * 0.16, r * 0.38, r * 0.16, 0, Math.PI * 2);
          ctx.arc(cxCloud + r * 0.16, r * 0.38, r * 0.16, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
      }
      case 'lightning': {
        ctx.fillStyle = '#FFD23F';
        ctx.strokeStyle = '#24123A';
        ctx.lineWidth = r * 0.09;
        ctx.beginPath();
        ctx.moveTo(r * 0.15, -r * 0.88);
        ctx.lineTo(-r * 0.48, r * 0.05);
        ctx.lineTo(-r * 0.04, r * 0.05);
        ctx.lineTo(-r * 0.2, r * 0.88);
        ctx.lineTo(r * 0.5, -r * 0.08);
        ctx.lineTo(r * 0.04, -r * 0.08);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        break;
      }
      case 'butterfly': {
        ctx.fillStyle = '#7B5CFF';
        ctx.strokeStyle = '#2ED9C3';
        ctx.lineWidth = r * 0.07;
        [[-1, -1], [1, -1]].forEach(([sx]) => {
          ctx.beginPath();
          ctx.ellipse(sx * r * 0.42, -r * 0.22, r * 0.45, r * 0.34, sx * -0.4, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FF4F8B';
          ctx.beginPath();
          ctx.ellipse(sx * r * 0.34, r * 0.3, r * 0.3, r * 0.26, sx * 0.4, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#7B5CFF';
        });
        ctx.fillStyle = '#24123A';
        roundRectPath(ctx, -r * 0.09, -r * 0.48, r * 0.18, r * 0.96, r * 0.09);
        ctx.fill();
        break;
      }
      case 'flower': {
        drawBlossom(ctx, 0, 0, r * 0.85, '#FF9671', '#FFD23F');
        break;
      }
      case 'cherry': {
        ctx.strokeStyle = '#2ED9C3';
        ctx.lineWidth = r * 0.1;
        ctx.beginPath();
        ctx.moveTo(-r * 0.38, r * 0.22);
        ctx.quadraticCurveTo(-r * 0.1, -r * 0.65, r * 0.15, -r * 0.72);
        ctx.quadraticCurveTo(r * 0.25, -r * 0.2, r * 0.4, r * 0.26);
        ctx.stroke();
        ctx.fillStyle = '#2ED9C3';
        ctx.beginPath();
        ctx.ellipse(r * 0.34, -r * 0.62, r * 0.26, r * 0.13, -0.4, 0, Math.PI * 2);
        ctx.fill();
        [[-r * 0.38, r * 0.38], [r * 0.4, r * 0.4]].forEach(([bx, by]) => {
          ctx.fillStyle = '#FF4F8B';
          ctx.beginPath();
          ctx.arc(bx, by, r * 0.32, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.5)';
          ctx.beginPath();
          ctx.arc(bx - r * 0.1, by - r * 0.1, r * 0.08, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
      }
      case 'boba': {
        ctx.fillStyle = '#F7DFC2';
        ctx.strokeStyle = '#24123A';
        ctx.lineWidth = r * 0.08;
        ctx.beginPath();
        ctx.moveTo(-r * 0.46, -r * 0.38);
        ctx.lineTo(r * 0.46, -r * 0.38);
        ctx.lineTo(r * 0.34, r * 0.72);
        ctx.lineTo(-r * 0.34, r * 0.72);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FF4F8B';
        roundRectPath(ctx, -r * 0.52, -r * 0.5, r * 1.04, r * 0.18, r * 0.08);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#2ED9C3';
        roundRectPath(ctx, -r * 0.07, -r * 0.88, r * 0.14, r * 0.45, r * 0.04);
        ctx.fill();
        ctx.fillStyle = '#24123A';
        [-r * 0.18, 0, r * 0.18, -r * 0.1, r * 0.12].forEach((px, idx) => {
          ctx.beginPath();
          ctx.arc(px, idx < 3 ? r * 0.54 : r * 0.36, r * 0.08, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
      }
      case 'disco': {
        const g = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 0.82);
        g.addColorStop(0, '#FFFFFF');
        g.addColorStop(0.5, '#C6D4F0');
        g.addColorStop(1, '#7B5CFF');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = r * 0.05;
        for (let a = -0.5; a <= 0.5; a += 0.33) {
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 0.78, Math.abs(a) * r * 0.78 + 1, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = '#FFD23F';
        drawFourPointStar(ctx, r * 0.62, -r * 0.58, r * 0.28, r * 0.07);
        ctx.fill();
        break;
      }
      case 'music': {
        ctx.fillStyle = '#7B5CFF';
        ctx.beginPath();
        ctx.ellipse(-r * 0.35, r * 0.42, r * 0.22, r * 0.16, -0.35, 0, Math.PI * 2);
        ctx.ellipse(r * 0.3, r * 0.28, r * 0.22, r * 0.16, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#7B5CFF';
        ctx.lineWidth = r * 0.13;
        ctx.beginPath();
        ctx.moveTo(-r * 0.18, r * 0.38); ctx.lineTo(-r * 0.18, -r * 0.48);
        ctx.lineTo(r * 0.48, -r * 0.64); ctx.lineTo(r * 0.48, r * 0.24);
        ctx.stroke();
        break;
      }
      case 'paw': {
        ctx.fillStyle = '#FF9671';
        ctx.beginPath();
        ctx.ellipse(0, r * 0.26, r * 0.42, r * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        [[-0.5, -0.14], [-0.18, -0.44], [0.18, -0.44], [0.5, -0.14]].forEach(([px, py]) => {
          ctx.beginPath();
          ctx.ellipse(px * r, py * r, r * 0.15, r * 0.2, px * 0.4, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
      }
      case 'halo': {
        ctx.strokeStyle = '#FFD23F';
        ctx.lineWidth = r * 0.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.78, r * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF7F2';
        ctx.lineWidth = r * 0.06;
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.03, r * 0.72, r * 0.24, 0, Math.PI, Math.PI * 1.85);
        ctx.stroke();
        break;
      }
      case 'horns': {
        ctx.fillStyle = '#FF4F8B';
        ctx.strokeStyle = '#24123A';
        ctx.lineWidth = r * 0.07;
        [-1, 1].forEach(side => {
          ctx.beginPath();
          ctx.moveTo(side * r * 0.22, r * 0.45);
          ctx.quadraticCurveTo(side * r * 0.85, r * 0.2, side * r * 0.65, -r * 0.62);
          ctx.quadraticCurveTo(side * r * 0.42, -r * 0.1, side * r * 0.56, r * 0.42);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
        });
        break;
      }
      case 'blush': {
        [-r * 0.48, r * 0.48].forEach(bx => {
          const bg = ctx.createRadialGradient(bx, 0, 0, bx, 0, r * 0.4);
          bg.addColorStop(0, 'rgba(255, 79, 139, 0.78)');
          bg.addColorStop(1, 'rgba(255, 79, 139, 0)');
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.ellipse(bx, 0, r * 0.4, r * 0.24, 0, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
      }
      case 'party-hat': {
        ctx.fillStyle = '#7B5CFF';
        ctx.strokeStyle = '#24123A';
        ctx.lineWidth = r * 0.08;
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.8);
        ctx.lineTo(-r * 0.62, r * 0.65);
        ctx.lineTo(r * 0.62, r * 0.65);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFD23F';
        ctx.beginPath();
        ctx.arc(0, -r * 0.82, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FF4F8B';
        ctx.beginPath();
        ctx.arc(-r * 0.16, r * 0.15, r * 0.12, 0, Math.PI * 2);
        ctx.arc(r * 0.2, r * 0.35, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'balloon': {
        ctx.strokeStyle = '#24123A';
        ctx.lineWidth = r * 0.06;
        ctx.beginPath();
        ctx.moveTo(0, r * 0.4);
        ctx.quadraticCurveTo(r * 0.16, r * 0.65, -r * 0.06, r * 0.92);
        ctx.stroke();
        ctx.fillStyle = '#2ED9C3';
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.16, r * 0.52, r * 0.64, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.ellipse(-r * 0.18, -r * 0.4, r * 0.12, r * 0.22, 0.3, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'camera': {
        ctx.fillStyle = '#FFF7F2';
        ctx.strokeStyle = '#24123A';
        ctx.lineWidth = r * 0.08;
        roundRectPath(ctx, -r * 0.78, -r * 0.42, r * 1.56, r * 1.0, r * 0.24);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#7B5CFF';
        ctx.beginPath();
        ctx.arc(0, r * 0.08, r * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(r * 0.1, -r * 0.02, r * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFD23F';
        drawFourPointStar(ctx, r * 0.58, -r * 0.64, r * 0.22, r * 0.06);
        ctx.fill();
        break;
      }
      case 'kiss': {
        ctx.fillStyle = '#FF4F8B';
        ctx.beginPath();
        ctx.moveTo(-r * 0.75, 0);
        ctx.quadraticCurveTo(-r * 0.35, -r * 0.48, 0, -r * 0.16);
        ctx.quadraticCurveTo(r * 0.35, -r * 0.48, r * 0.75, 0);
        ctx.quadraticCurveTo(0, r * 0.55, -r * 0.75, 0);
        ctx.fill();
        ctx.strokeStyle = '#FFF7F2';
        ctx.lineWidth = r * 0.06;
        ctx.beginPath();
        ctx.moveTo(-r * 0.55, 0);
        ctx.lineTo(r * 0.55, 0);
        ctx.stroke();
        break;
      }
    }
    ctx.restore();
  }

  /* =========================================================================
     8. 108 DISTINCT FRAMES (24 BESPOKE + 84 THEMED DESIGNS, MARGIN-SAFE)
     ========================================================================= */

  function drawThemedFrameBg(ctx, spec, layout) {
    const { w, h } = layout;
    const [c1, c2] = spec.bg;
    const [a1, a2] = spec.acc;
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Pattern layer (bold, crisp, high-visibility across thumbnails & prints)
    ctx.save();
    if (spec.pat === 'dots') {
      ctx.fillStyle = a1;
      ctx.globalAlpha = 0.45;
      for (let y = 24; y < h; y += 56) {
        for (let x = 24; x < w; x += 56) {
          ctx.beginPath();
          ctx.arc(x + ((y / 56) % 2) * 28, y, 10, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (spec.pat === 'halftone') {
      ctx.fillStyle = a2;
      ctx.globalAlpha = 0.42;
      for (let y = 16; y < h; y += 32) {
        for (let x = 16; x < w; x += 32) {
          ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (spec.pat === 'stripes') {
      ctx.globalAlpha = 0.72;
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 === 0 ? a1 : a2;
        ctx.fillRect(0, i * 18, w, 13);
        ctx.fillRect(0, h - (i + 1) * 18, w, 13);
      }
    } else if (spec.pat === 'diagonal') {
      ctx.strokeStyle = a1;
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 22;
      for (let d = -h; d < w + h; d += 72) {
        ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + h * 0.45, h); ctx.stroke();
      }
    } else if (spec.pat === 'check' || spec.pat === 'gingham') {
      const sq = 44;
      ctx.fillStyle = a1;
      ctx.globalAlpha = spec.pat === 'gingham' ? 0.32 : 0.48;
      for (let y = 0; y < h; y += sq) {
        for (let x = 0; x < w; x += sq) {
          if (((x / sq) + (y / sq)) % 2 === 0) ctx.fillRect(x, y, sq, sq);
        }
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = c1;
      roundRectPath(ctx, 48, 48, w - 96, h - 96, 22);
      ctx.fill();
    } else if (spec.pat === 'grid') {
      ctx.strokeStyle = a1;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 2.5;
      for (let x = 36; x < w; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 36; y < h; y += 48) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
    } else if (spec.pat === 'tartan') {
      ctx.fillStyle = a1;
      ctx.globalAlpha = 0.3;
      for (let x = 0; x < w; x += 84) ctx.fillRect(x, 0, 24, h);
      for (let y = 0; y < h; y += 84) ctx.fillRect(0, y, w, 24);
      ctx.fillStyle = a2;
      ctx.globalAlpha = 0.4;
      for (let x = 42; x < w; x += 84) ctx.fillRect(x, 0, 9, h);
      for (let y = 42; y < h; y += 84) ctx.fillRect(0, y, w, 9);
    } else if (spec.pat === 'confetti' || spec.pat === 'terrazzo') {
      for (let i = 0; i < 64; i++) {
        ctx.fillStyle = i % 2 === 0 ? a1 : a2;
        ctx.globalAlpha = 0.65;
        const px = ((i * 211) % (w - 40)) + 20;
        const py = ((i * 337) % (h - 40)) + 20;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(i * 0.7);
        if (spec.pat === 'terrazzo') {
          ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(16, -12); ctx.lineTo(8, 14); ctx.closePath(); ctx.fill();
        } else {
          ctx.fillRect(-10, -5, 20, 10);
        }
        ctx.restore();
      }
    } else if (spec.pat === 'stars' || spec.pat === 'sparkles') {
      for (let i = 0; i < 42; i++) {
        ctx.fillStyle = i % 2 === 0 ? a1 : a2;
        ctx.globalAlpha = 0.72;
        const sx = ((i * 197) % (w - 50)) + 25;
        const sy = ((i * 283) % (h - 50)) + 25;
        drawFourPointStar(ctx, sx, sy, 14 + (i % 3) * 5, 4.5);
        ctx.fill();
      }
    } else if (spec.pat === 'hearts') {
      ctx.globalAlpha = 0.55;
      for (let i = 0; i < 38; i++) {
        ctx.fillStyle = i % 2 === 0 ? a1 : a2;
        drawHeartShape(ctx, ((i * 223) % (w - 60)) + 30, ((i * 311) % (h - 60)) + 30, 32);
        ctx.fill();
      }
    } else if (spec.pat === 'waves') {
      ctx.fillStyle = a1;
      ctx.globalAlpha = 0.62;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, 58);
      for (let x = w; x >= 0; x -= 90) ctx.quadraticCurveTo(x - 45, 84, x - 90, 58);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = a2;
      ctx.beginPath();
      ctx.moveTo(0, h); ctx.lineTo(w, h); ctx.lineTo(w, h - 58);
      for (let x = w; x >= 0; x -= 90) ctx.quadraticCurveTo(x - 45, h - 84, x - 90, h - 58);
      ctx.closePath(); ctx.fill();
    } else if (spec.pat === 'marble') {
      ctx.strokeStyle = a1;
      ctx.globalAlpha = 0.4;
      ctx.lineWidth = 6;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(0, (h / 6) * i);
        ctx.bezierCurveTo(w * 0.3, (h / 6) * i + 65, w * 0.7, (h / 6) * i - 65, w, (h / 6) * i + 25);
        ctx.stroke();
      }
    } else if (spec.pat === 'pixel') {
      const p = 18;
      for (let x = 18; x < w - 18; x += p * 2) {
        ctx.fillStyle = (x / (p * 2)) % 2 === 0 ? a1 : a2;
        ctx.fillRect(x, 12, p, p);
        ctx.fillRect(x, h - 12 - p, p, p);
      }
    } else if (spec.pat === 'film') {
      ctx.fillStyle = '#18181D';
      for (let y = 30; y < h - 30; y += 84) {
        roundRectPath(ctx, 24, y, 30, 40, 6); ctx.fill();
        roundRectPath(ctx, w - 54, y, 30, 40, 6); ctx.fill();
      }
    } else if (spec.pat === 'stamp') {
      ctx.fillStyle = a1;
      for (let x = 24; x < w; x += 64) {
        ctx.fillRect(x, 10, 28, 12);
        ctx.fillRect(x, h - 22, 28, 12);
      }
      ctx.fillStyle = a2;
      for (let x = 56; x < w; x += 64) {
        ctx.fillRect(x, 10, 28, 12);
        ctx.fillRect(x, h - 22, 28, 12);
      }
    } else if (spec.pat === 'drip') {
      // Glossy icing / paint drips along top edge
      ctx.fillStyle = a1;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, 34);
      for (let x = w; x >= 0; x -= 60) {
        const drop = 44 + ((x * 7) % 36);
        ctx.quadraticCurveTo(x - 15, drop, x - 30, 34);
        ctx.quadraticCurveTo(x - 45, 22, x - 60, 34);
      }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = a2;
      ctx.globalAlpha = 0.65;
      ctx.fillRect(0, h - 24, w, 24);
    } else if (spec.pat === 'rays') {
      // Bold radial sunburst wedges extending into outer borders
      const cx = w / 2, cy = h / 2;
      const maxR = Math.hypot(w, h);
      const count = 20;
      ctx.globalAlpha = 0.24;
      for (let i = 0; i < count; i += 2) {
        ctx.fillStyle = i % 4 === 0 ? a1 : a2;
        const ang1 = (i * Math.PI * 2) / count;
        const ang2 = ((i + 1) * Math.PI * 2) / count;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(ang1) * maxR, cy + Math.sin(ang1) * maxR);
        ctx.lineTo(cx + Math.cos(ang2) * maxR, cy + Math.sin(ang2) * maxR);
        ctx.closePath();
        ctx.fill();
      }
    } else if (spec.pat === 'constellation') {
      const pts = [];
      for (let i = 0; i < 18; i++) {
        pts.push([((i * 199) % (w - 80)) + 40, ((i * 293) % (h - 80)) + 40]);
      }
      ctx.strokeStyle = a1;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      for (let i = 0; i < pts.length - 1; i++) {
        ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 0.8;
      pts.forEach(([px, py], i) => {
        ctx.fillStyle = i % 2 === 0 ? a1 : a2;
        drawFourPointStar(ctx, px, py, 11, 3.5);
        ctx.fill();
      });
    } else if (spec.pat === 'bevel') {
      // Fine architectural museum mat lines
      ctx.strokeStyle = a2;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 3;
      ctx.strokeRect(42, 42, w - 84, h - 84);
      ctx.strokeRect(54, 54, w - 108, h - 108);
    }
    ctx.restore();

    // Outer border treatment
    ctx.save();
    if (spec.bdr === 'neon') {
      ctx.strokeStyle = a1;
      ctx.shadowColor = a1;
      ctx.shadowBlur = 20;
      ctx.lineWidth = 6;
      roundRectPath(ctx, 24, 24, w - 48, h - 48, 24);
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else if (spec.bdr === 'double' || spec.bdr === 'gold') {
      ctx.strokeStyle = a1;
      ctx.lineWidth = 4;
      roundRectPath(ctx, 24, 24, w - 48, h - 48, 18);
      ctx.stroke();
      ctx.lineWidth = 2;
      roundRectPath(ctx, 36, 36, w - 72, h - 72, 14);
      ctx.stroke();
    } else if (spec.bdr === 'ink') {
      ctx.strokeStyle = a1;
      ctx.lineWidth = 8;
      ctx.strokeRect(20, 20, w - 40, h - 40);
    } else if (spec.bdr === 'dashed') {
      ctx.strokeStyle = a1;
      ctx.lineWidth = 4;
      ctx.setLineDash([16, 12]);
      roundRectPath(ctx, 24, 24, w - 48, h - 48, 18);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (spec.bdr === 'chrome') {
      ctx.strokeStyle = a1;
      ctx.lineWidth = 6;
      roundRectPath(ctx, 22, 22, w - 44, h - 44, 22);
      ctx.stroke();
    } else if (spec.bdr === 'scallop') {
      ctx.strokeStyle = a1;
      ctx.lineWidth = 5;
      roundRectPath(ctx, 24, 24, w - 48, h - 48, 28);
      ctx.stroke();
    } else if (spec.bdr === 'lace') {
      ctx.fillStyle = '#FFFFFF';
      for (let x = 22; x < w; x += 42) {
        ctx.beginPath(); ctx.arc(x, 14, 16, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x, h - 14, 16, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = a1;
      ctx.lineWidth = 3;
      roundRectPath(ctx, 26, 26, w - 52, h - 52, 22);
      ctx.stroke();
    } else if (spec.bdr === 'check-edge') {
      const sq = 20;
      for (let x = 0; x < w; x += sq) {
        ctx.fillStyle = (x / sq) % 2 === 0 ? a1 : '#FFFFFF';
        ctx.fillRect(x, 0, sq, sq);
        ctx.fillRect(x, h - sq, sq, sq);
      }
      ctx.strokeStyle = a1;
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 20, w - 40, h - 40);
    } else if (spec.bdr === 'prism') {
      const pg = ctx.createLinearGradient(0, 0, w, h);
      pg.addColorStop(0, '#FF4F8B');
      pg.addColorStop(0.25, '#FFD23F');
      pg.addColorStop(0.5, '#2ED9C3');
      pg.addColorStop(0.75, '#7B5CFF');
      pg.addColorStop(1, '#FF4F8B');
      ctx.strokeStyle = pg;
      ctx.lineWidth = 10;
      roundRectPath(ctx, 20, 20, w - 40, h - 40, 24);
      ctx.stroke();
    } else if (spec.bdr === 'cyber-edge') {
      ctx.strokeStyle = a1;
      ctx.lineWidth = 5;
      [[24, 24, 1, 1], [w - 24, 24, -1, 1], [24, h - 24, 1, -1], [w - 24, h - 24, -1, -1]].forEach(([cx, cy, sx, sy]) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy + sy * 60); ctx.lineTo(cx, cy); ctx.lineTo(cx + sx * 60, cy);
        ctx.stroke();
      });
      ctx.strokeStyle = a2;
      ctx.lineWidth = 2;
      ctx.strokeRect(36, 36, w - 72, h - 72);
    }
    ctx.restore();
  }

  function drawThemedFrameFg(ctx, spec, layout) {
    if (!spec.motif || spec.motif === 'none') return;
    const { w, h } = layout;
    const [a1, a2] = spec.acc;
    ctx.save();
    switch (spec.motif) {
      case 'blossoms':
        drawBlossom(ctx, 48, 48, 24, a1);
        drawBlossom(ctx, w - 48, 48, 22, a2);
        drawBlossom(ctx, 48, h - 48, 22, a2);
        drawBlossom(ctx, w - 48, h - 48, 24, a1);
        break;
      case 'hearts':
        ctx.fillStyle = a1;
        drawHeartShape(ctx, 48, 48, 30); ctx.fill();
        drawHeartShape(ctx, w - 48, 48, 30); ctx.fill();
        ctx.fillStyle = a2;
        drawHeartShape(ctx, 48, h - 48, 28); ctx.fill();
        drawHeartShape(ctx, w - 48, h - 48, 28); ctx.fill();
        break;
      case 'stars':
        ctx.fillStyle = a1;
        drawFivePointStar(ctx, 48, 48, 20, 9); ctx.fill();
        drawFivePointStar(ctx, w - 48, h - 48, 20, 9); ctx.fill();
        ctx.fillStyle = a2;
        drawFivePointStar(ctx, w - 48, 48, 18, 8); ctx.fill();
        drawFivePointStar(ctx, 48, h - 48, 18, 8); ctx.fill();
        break;
      case 'sparkles':
        ctx.fillStyle = a1;
        drawFourPointStar(ctx, 50, 50, 20, 5); ctx.fill();
        drawFourPointStar(ctx, w - 50, h - 50, 22, 6); ctx.fill();
        ctx.fillStyle = a2;
        drawFourPointStar(ctx, w - 50, 50, 18, 5); ctx.fill();
        break;
      case 'cherries':
        drawSticker(ctx, 'cherry', 48, 48, 44, -0.1);
        drawSticker(ctx, 'cherry', w - 48, h - 48, 44, 0.1);
        break;
      case 'butterflies':
        drawSticker(ctx, 'butterfly', 52, 50, 48, -0.2);
        drawSticker(ctx, 'butterfly', w - 52, h - 50, 48, 0.2);
        break;
      case 'moons':
        ctx.fillStyle = a2;
        ctx.beginPath(); ctx.arc(52, 48, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = spec.bg[0];
        ctx.beginPath(); ctx.arc(60, 42, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = a1;
        drawFourPointStar(ctx, w - 48, 48, 16, 4); ctx.fill();
        break;
      case 'balloons':
        drawSticker(ctx, 'balloon', 48, 54, 48, -0.12);
        drawSticker(ctx, 'balloon', w - 48, 54, 48, 0.12);
        break;
      case 'bows':
        drawSticker(ctx, 'bow', 50, 48, 44, -0.15);
        drawSticker(ctx, 'bow', w - 50, h - 48, 44, 0.15);
        break;
      case 'bubbles':
        ctx.fillStyle = a1;
        ctx.globalAlpha = 0.7;
        [[44, 48, 12], [64, 38, 7], [w - 46, h - 44, 13]].forEach(([bx, by, br]) => {
          ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
        });
        break;
      case 'music':
        drawSticker(ctx, 'music', 50, 50, 44, -0.1);
        drawSticker(ctx, 'music', w - 50, h - 50, 44, 0.1);
        break;
      case 'lightning':
        drawSticker(ctx, 'lightning', 48, 50, 42, -0.1);
        drawSticker(ctx, 'lightning', w - 48, h - 50, 42, 0.1);
        break;
      case 'clouds':
        ctx.fillStyle = '#FFFFFF';
        [[52, 46], [w - 52, 46]].forEach(([cx, cy]) => {
          ctx.beginPath();
          ctx.arc(cx, cy, 18, 0, Math.PI * 2);
          ctx.arc(cx - 14, cy + 4, 13, 0, Math.PI * 2);
          ctx.arc(cx + 14, cy + 4, 13, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
      case 'crown':
        drawSticker(ctx, 'crown', 52, 48, 44, -0.15);
        drawSticker(ctx, 'sparkle-gold', w - 48, h - 48, 42, 0);
        break;
      case 'deco':
        // Art Deco corner sun-fans
        ctx.strokeStyle = a1;
        ctx.lineWidth = 3;
        [[28, 28, 0, Math.PI / 2], [w - 28, 28, Math.PI / 2, Math.PI], [w - 28, h - 28, Math.PI, Math.PI * 1.5], [28, h - 28, Math.PI * 1.5, Math.PI * 2]].forEach(([cx, cy, sA, eA]) => {
          [22, 36, 50].forEach(rad => {
            ctx.beginPath(); ctx.arc(cx, cy, rad, sA, eA); ctx.stroke();
          });
        });
        break;
      case 'leaves':
        ctx.fillStyle = a1;
        [[46, 46, 0.5], [w - 46, 46, -0.5], [46, h - 46, -0.5], [w - 46, h - 46, 0.5]].forEach(([lx, ly, rot]) => {
          ctx.save();
          ctx.translate(lx, ly);
          ctx.rotate(rot);
          ctx.beginPath(); ctx.ellipse(-12, 0, 16, 7, 0.4, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(12, 0, 16, 7, -0.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = a2;
          ctx.beginPath(); ctx.arc(0, -10, 5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = a1;
          ctx.restore();
        });
        break;
    }
    ctx.restore();
  }

  function drawFrameBackground(ctx, frameId, layout) {
    const { w, h } = layout;
    ctx.save();

    switch (frameId) {
      case 'classic-white': {
        const wg = ctx.createLinearGradient(0, 0, w, h);
        wg.addColorStop(0, '#FFFFFF');
        wg.addColorStop(1, '#F7F5F2');
        ctx.fillStyle = wg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(36, 18, 58, 0.08)';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        break;
      }

      case 'film-strip': {
        ctx.fillStyle = '#18181D';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFF7F2';
        const holeW = 34, holeH = 44, step = 92;
        if (layout.id === 'postcard') {
          for (let x = 36; x < w - 40; x += step) {
            roundRectPath(ctx, x, 24, holeH, holeW, 8); ctx.fill();
            roundRectPath(ctx, x, h - 58, holeH, holeW, 8); ctx.fill();
          }
        } else {
          for (let y = 36; y < h - 40; y += step) {
            roundRectPath(ctx, 26, y, holeW, holeH, 8); ctx.fill();
            roundRectPath(ctx, w - 60, y, holeW, holeH, 8); ctx.fill();
          }
        }
        ctx.fillStyle = '#FFB84D';
        ctx.font = `700 22px 'Space Mono', monospace`;
        layout.slots.forEach((s, idx) => {
          ctx.fillText(`0${idx + 1}A`, s.x + 8, s.y - 12);
        });
        break;
      }

      case 'polaroid': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#FCF8F0');
        g.addColorStop(1, '#EFE7D8');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(36, 18, 58, 0.08)';
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, w - 6, h - 6);
        // Subtle kraft masking tape at top corners
        ctx.fillStyle = 'rgba(235, 212, 174, 0.85)';
        ctx.save(); ctx.translate(58, 34); ctx.rotate(-0.45); ctx.fillRect(-46, -14, 92, 28); ctx.restore();
        ctx.save(); ctx.translate(w - 58, 34); ctx.rotate(0.45); ctx.fillRect(-46, -14, 92, 28); ctx.restore();
        break;
      }

      case 'neon-glow': {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#1B0D33');
        g.addColorStop(1, '#0F071E');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FF4F8B';
        ctx.shadowColor = '#FF4F8B';
        ctx.shadowBlur = 24;
        ctx.lineWidth = 8;
        roundRectPath(ctx, 24, 24, w - 48, h - 48, 28);
        ctx.stroke();
        ctx.strokeStyle = '#2ED9C3';
        ctx.shadowColor = '#2ED9C3';
        ctx.shadowBlur = 18;
        ctx.lineWidth = 4;
        roundRectPath(ctx, 42, 42, w - 84, h - 84, 22);
        ctx.stroke();
        ctx.shadowBlur = 0;
        break;
      }

      case 'retro-sunset': {
        const sg = ctx.createLinearGradient(0, 0, 0, h);
        sg.addColorStop(0, '#FFF5E1');
        sg.addColorStop(0.5, '#FFE4D6');
        sg.addColorStop(1, '#FFEBF4');
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, w, h);
        const stripes = ['#FF4F8B', '#FF9671', '#FFD23F', '#7B5CFF'];
        stripes.forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.fillRect(0, i * 18, w, 14);
          ctx.fillRect(0, h - (i + 1) * 18, w, 14);
        });
        // Warm sunset half-disc in footer corner
        ctx.fillStyle = 'rgba(255, 150, 113, 0.45)';
        ctx.beginPath(); ctx.arc(w - 88, h - 72, 42, Math.PI, 0); ctx.fill();
        break;
      }

      case 'y2k-chrome': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#F6F8FC');
        g.addColorStop(0.28, '#BCC7DC');
        g.addColorStop(0.55, '#FFFFFF');
        g.addColorStop(0.82, '#9AA8C4');
        g.addColorStop(1, '#EDF1F8');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6D7A96';
        ctx.lineWidth = 6;
        roundRectPath(ctx, 20, 20, w - 40, h - 40, 28);
        ctx.stroke();
        break;
      }

      case 'floral-garden': {
        ctx.fillStyle = '#F6FBF2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B7DFB9';
        ctx.lineWidth = 6;
        roundRectPath(ctx, 26, 26, w - 52, h - 52, 24);
        ctx.stroke();
        break;
      }

      case 'birthday-party': {
        ctx.fillStyle = '#FFF8E2';
        ctx.fillRect(0, 0, w, h);
        const cols = ['#FF4F8B', '#7B5CFF', '#2ED9C3', '#FFD23F', '#FF9671'];
        for (let i = 0; i < 42; i++) {
          ctx.fillStyle = cols[i % cols.length];
          const px = ((i * 211) % (w - 40)) + 20;
          const py = ((i * 337) % (h - 40)) + 20;
          ctx.beginPath();
          ctx.arc(px, py, 7 + (i % 4) * 2, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      }

      case 'wedding-gold': {
        ctx.fillStyle = '#FCF9F1';
        ctx.fillRect(0, 0, w, h);
        const gold = ctx.createLinearGradient(0, 0, w, h);
        gold.addColorStop(0, '#B88D38');
        gold.addColorStop(0.5, '#EAD18B');
        gold.addColorStop(1, '#B88D38');
        ctx.strokeStyle = gold;
        ctx.lineWidth = 5;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.lineWidth = 2;
        ctx.strokeRect(38, 38, w - 76, h - 76);
        break;
      }

      case 'comic-pop': {
        ctx.fillStyle = '#FFD23F';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 79, 139, 0.25)';
        for (let y = 18; y < h; y += 36) {
          for (let x = 18; x < w; x += 36) {
            ctx.beginPath();
            ctx.arc(x, y, 7, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.strokeStyle = '#1D1229';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        break;
      }

      case 'starry-night': {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#11163A');
        g.addColorStop(0.6, '#1E2559');
        g.addColorStop(1, '#2D1E5F');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 60; i++) {
          ctx.fillStyle = i % 3 === 0 ? '#FFD23F' : '#FFF7F2';
          const sx = ((i * 193) % (w - 30)) + 15;
          const sy = ((i * 271) % (h - 30)) + 15;
          ctx.beginPath();
          ctx.arc(sx, sy, 2 + (i % 3) * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      }

      case 'minimal-black': {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#16161C');
        bg.addColorStop(1, '#0D0D11');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 2;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 3;
        [[26, 26, 1, 1], [w - 26, 26, -1, 1], [26, h - 26, 1, -1], [w - 26, h - 26, -1, -1]].forEach(([cx, cy, sx, sy]) => {
          ctx.beginPath(); ctx.moveTo(cx, cy + sy * 22); ctx.lineTo(cx, cy); ctx.lineTo(cx + sx * 22, cy); ctx.stroke();
        });
        break;
      }

      case 'cute-hearts': {
        ctx.fillStyle = '#FFEAF2';
        ctx.fillRect(0, 0, w, h);
        const hCols = ['#FF4F8B', '#FF9671', '#C8A4FF'];
        for (let i = 0; i < 38; i++) {
          ctx.fillStyle = hCols[i % hCols.length];
          ctx.globalAlpha = 0.45;
          drawHeartShape(ctx, ((i * 227) % (w - 60)) + 30, ((i * 313) % (h - 60)) + 30, 32);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }

      case 'festive-lights': {
        ctx.fillStyle = '#1D1533';
        ctx.fillRect(0, 0, w, h);
        break;
      }

      case 'ocean-waves': {
        ctx.fillStyle = '#E6FBF8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2ED9C3';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(w, 0);
        ctx.lineTo(w, 66);
        for (let x = w; x >= 0; x -= 80) {
          ctx.quadraticCurveTo(x - 40, 92, x - 80, 66);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#19A7B8';
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(w, h);
        ctx.lineTo(w, h - 72);
        for (let x = w; x >= 0; x -= 90) {
          ctx.quadraticCurveTo(x - 45, h - 102, x - 90, h - 72);
        }
        ctx.closePath();
        ctx.fill();
        break;
      }

      case 'newspaper': {
        ctx.fillStyle = '#F3EFE4';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A2622';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#2A2622';
        ctx.font = `700 32px 'Playfair Display', Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('THE DAILY EDITION', w / 2, 66);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(44, 78); ctx.lineTo(w - 44, 78);
        ctx.stroke();
        break;
      }

      case 'checkerboard': {
        const sq = 48;
        ctx.fillStyle = '#FFF7F2';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FF4F8B';
        for (let y = 0; y < h; y += sq) {
          for (let x = 0; x < w; x += sq) {
            if (((x / sq) + (y / sq)) % 2 === 0) {
              ctx.fillRect(x, y, sq, sq);
            }
          }
        }
        // Clean inner cream mat so footer text stays crisp
        ctx.fillStyle = '#FFF7F2';
        roundRectPath(ctx, 56, 56, w - 112, h - 112, 24);
        ctx.fill();
        ctx.strokeStyle = '#24123A';
        ctx.lineWidth = 5;
        roundRectPath(ctx, 56, 56, w - 112, h - 112, 24);
        ctx.stroke();
        break;
      }

      case 'disco-fever': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#1B0E2E');
        g.addColorStop(0.5, '#331659');
        g.addColorStop(1, '#140826');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Mirror tile border mosaic
        const tile = 32;
        const hues = ['#7B5CFF', '#FF4F8B', '#2ED9C3', '#FFD23F', '#B6C9FF'];
        for (let x = 0; x < w; x += tile) {
          ctx.fillStyle = hues[(x / tile) % hues.length];
          ctx.globalAlpha = 0.65;
          ctx.fillRect(x + 2, 4, tile - 4, 24);
          ctx.fillRect(x + 2, h - 28, tile - 4, 24);
        }
        ctx.globalAlpha = 1;
        break;
      }

      case 'pastel-rainbow': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#FFE0EC');
        g.addColorStop(0.35, '#FFF3D6');
        g.addColorStop(0.7, '#DCFBF4');
        g.addColorStop(1, '#EAE0FF');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 8;
        roundRectPath(ctx, 24, 24, w - 48, h - 48, 28);
        ctx.stroke();
        break;
      }

      case 'arcade-pixel': {
        ctx.fillStyle = '#0D0B1A';
        ctx.fillRect(0, 0, w, h);
        // Pixel border blocks
        const p = 18;
        for (let x = 18; x < w - 18; x += p * 2) {
          ctx.fillStyle = (x / (p * 2)) % 2 === 0 ? '#2ED9C3' : '#FF4F8B';
          ctx.fillRect(x, 14, p, p);
          ctx.fillRect(x, h - 14 - p, p, p);
        }
        ctx.fillStyle = '#FFD23F';
        ctx.font = `700 22px 'Space Mono', monospace`;
        ctx.textAlign = 'left';
        ctx.fillText('1UP', 48, 62);
        ctx.textAlign = 'right';
        ctx.fillText('HI-SCORE 9999', w - 48, 62);
        break;
      }

      case 'botanical-sage': {
        ctx.fillStyle = '#E8EFE5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6A8E6E';
        ctx.lineWidth = 4;
        roundRectPath(ctx, 26, 26, w - 52, h - 52, 20);
        ctx.stroke();
        ctx.strokeStyle = '#C9A86A';
        ctx.lineWidth = 2;
        roundRectPath(ctx, 36, 36, w - 72, h - 72, 16);
        ctx.stroke();
        break;
      }

      case 'holographic': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#FFB8E6');
        g.addColorStop(0.25, '#B6F5EA');
        g.addColorStop(0.5, '#FFF5B8');
        g.addColorStop(0.75, '#C8B8FF');
        g.addColorStop(1, '#FFB8E6');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = 8;
        roundRectPath(ctx, 22, 22, w - 44, h - 44, 26);
        ctx.stroke();
        break;
      }

      case 'gingham-picnic': {
        ctx.fillStyle = '#FFF9F6';
        ctx.fillRect(0, 0, w, h);
        const step = 44;
        ctx.fillStyle = 'rgba(255, 79, 139, 0.22)';
        for (let x = 0; x < w; x += step * 2) ctx.fillRect(x, 0, step, h);
        for (let y = 0; y < h; y += step * 2) ctx.fillRect(0, y, w, step);
        ctx.fillStyle = '#FFF7F2';
        roundRectPath(ctx, 48, 48, w - 96, h - 96, 22);
        ctx.fill();
        break;
      }

      case 'cloud-nine': {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#AEE2FF');
        g.addColorStop(0.5, '#DDF2FF');
        g.addColorStop(1, '#F3E8FF');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Fluffy scalloped clouds at top & bottom
        ctx.fillStyle = '#FFFFFF';
        for (let x = 20; x < w; x += 96) {
          ctx.beginPath(); ctx.arc(x, 22, 46, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x + 20, h - 18, 48, 0, Math.PI * 2); ctx.fill();
        }
        break;
      }

      default: {
        const spec = FRAME_SPEC_MAP.get(frameId);
        if (spec) {
          drawThemedFrameBg(ctx, spec, layout);
        } else {
          drawShowstopperBg(ctx, frameId, layout);
        }
        break;
      }
    }

    ctx.restore();
  }

  function drawShowstopperBg(ctx, frameId, layout) {
    const { w, h, slots, footerRect } = layout;
    switch (frameId) {
      case 'kpop-photocard': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#FFD6EC');
        g.addColorStop(0.5, '#E2DCFF');
        g.addColorStop(1, '#CCF7F0');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Pearl gem border beads along outer edge
        for (let x = 36; x < w - 20; x += 48) {
          [26, h - 26].forEach(by => {
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath(); ctx.arc(x, by, 10, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(255, 79, 139, 0.35)';
            ctx.beginPath(); ctx.arc(x + 24, by, 6, 0, Math.PI * 2); ctx.fill();
          });
        }
        ctx.fillStyle = '#FF4F8B';
        ctx.font = `700 22px 'Fredoka', sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('★ BIAS CHECK ★ SPECIAL EDITION ★', w / 2, 62);
        break;
      }

      case 'retro-os95': {
        ctx.fillStyle = '#008080';
        ctx.fillRect(0, 0, w, h);
        // Raised 3D classic gray window
        ctx.fillStyle = '#C0C0C0';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(16, h - 16); ctx.lineTo(16, 16); ctx.lineTo(w - 16, 16); ctx.stroke();
        ctx.strokeStyle = '#404040';
        ctx.beginPath(); ctx.moveTo(w - 16, 16); ctx.lineTo(w - 16, h - 16); ctx.lineTo(16, h - 16); ctx.stroke();
        // Classic navy titlebar
        const tg = ctx.createLinearGradient(28, 0, w - 28, 0);
        tg.addColorStop(0, '#000080');
        tg.addColorStop(1, '#1084D0');
        ctx.fillStyle = tg;
        ctx.fillRect(28, 28, w - 56, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `700 24px 'Space Mono', monospace`;
        ctx.textAlign = 'left';
        ctx.fillText('Booth_Studio.exe', 44, 58);
        // Window control boxes
        ['_', '□', '×'].forEach((sym, i) => {
          const bx = w - 160 + i * 42;
          ctx.fillStyle = '#C0C0C0';
          ctx.fillRect(bx, 35, 34, 32);
          ctx.fillStyle = '#000000';
          ctx.textAlign = 'center';
          ctx.fillText(sym, bx + 17, 58);
        });
        break;
      }

      case 'magazine-vogue': {
        ctx.fillStyle = '#141218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FF4F8B';
        ctx.lineWidth = 6;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#FFF7F2';
        ctx.font = `700 54px 'Playfair Display', Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ATELIER VOGUE', w / 2, 66);
        // Barcode in bottom-left margin
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(46, h - 98, 128, 56);
        ctx.fillStyle = '#141218';
        for (let bx = 54; bx < 164; bx += 7) {
          ctx.fillRect(bx, h - 90, (bx % 3) + 2, 40);
        }
        break;
      }

      case 'cyber-hud': {
        ctx.fillStyle = '#070B18';
        ctx.fillRect(0, 0, w, h);
        // Faint tech grid
        ctx.strokeStyle = 'rgba(46, 217, 195, 0.14)';
        ctx.lineWidth = 2;
        for (let x = 40; x < w; x += 60) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 40; y < h; y += 60) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        // HUD Telemetry
        ctx.fillStyle = '#FF4F8B';
        ctx.beginPath(); ctx.arc(54, 48, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2ED9C3';
        ctx.font = `700 22px 'Space Mono', monospace`;
        ctx.textAlign = 'left';
        ctx.fillText('REC ● CAM-01 • 60FPS', 74, 56);
        ctx.textAlign = 'right';
        ctx.fillText('SIGNAL 99%', w - 46, 56);
        break;
      }

      case 'stained-glass': {
        ctx.fillStyle = '#160B24';
        ctx.fillRect(0, 0, w, h);
        const jewel = ['#FF4F8B', '#7B5CFF', '#2ED9C3', '#FFD23F', '#FF9671', '#4CC9F0'];
        const cell = 84;
        for (let y = 0; y < h; y += cell) {
          for (let x = 0; x < w; x += cell) {
            const c1 = jewel[((x / cell) + (y / cell)) % jewel.length];
            const c2 = jewel[((x / cell) * 2 + (y / cell) + 2) % jewel.length];
            ctx.fillStyle = c1;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + cell, y); ctx.lineTo(x, y + cell); ctx.closePath(); ctx.fill();
            ctx.fillStyle = c2;
            ctx.beginPath(); ctx.moveTo(x + cell, y); ctx.lineTo(x + cell, y + cell); ctx.lineTo(x, y + cell); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#160B24';
            ctx.lineWidth = 6;
            ctx.strokeRect(x, y, cell, cell);
          }
        }
        // Dark matte behind footer so caption pops
        ctx.fillStyle = 'rgba(22, 11, 36, 0.88)';
        roundRectPath(ctx, footerRect.x + 12, footerRect.y + 8, footerRect.w - 24, footerRect.h - 16, 18);
        ctx.fill();
        break;
      }

      case 'japanese-purikura': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#FF6EB4');
        g.addColorStop(0.5, '#A67CFF');
        g.addColorStop(1, '#4CE8D6');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        roundRectPath(ctx, 26, 26, w - 52, h - 52, 32);
        ctx.fill();
        const inner = ctx.createLinearGradient(0, 0, w, h);
        inner.addColorStop(0, '#FFE4F3');
        inner.addColorStop(1, '#E2FAFF');
        ctx.fillStyle = inner;
        roundRectPath(ctx, 38, 38, w - 76, h - 76, 26);
        ctx.fill();
        ctx.fillStyle = '#FF4F8B';
        ctx.font = `700 26px 'Fredoka', sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('★ SUPER KAWAII PURIKURA ★', w / 2, 74);
        break;
      }

      case 'vinyl-sleeve': {
        ctx.fillStyle = '#191720';
        ctx.fillRect(0, 0, w, h);
        // Peeking vinyl disc in top-right margin
        ctx.save();
        ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
        ctx.fillStyle = '#0B0A0F';
        ctx.beginPath(); ctx.arc(w - 30, 30, 120, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.lineWidth = 3;
        [60, 82, 102].forEach(r => {
          ctx.beginPath(); ctx.arc(w - 30, 30, r, 0, Math.PI * 2); ctx.stroke();
        });
        ctx.fillStyle = '#FF4F8B';
        ctx.beginPath(); ctx.arc(w - 30, 30, 32, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.fillStyle = '#FFD23F';
        ctx.font = `700 20px 'Space Mono', monospace`;
        ctx.textAlign = 'left';
        ctx.fillText('SIDE A • STEREO 33⅓ RPM', 44, 58);
        break;
      }

      case 'ticket-stub': {
        ctx.fillStyle = '#B8293D';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FCF3DF';
        roundRectPath(ctx, 28, 28, w - 56, h - 56, 18);
        ctx.fill();
        // Semicircular ticket notches at corners
        ctx.fillStyle = '#B8293D';
        [[28, 28], [w - 28, 28], [28, h - 28], [w - 28, h - 28]].forEach(([nx, ny]) => {
          ctx.beginPath(); ctx.arc(nx, ny, 26, 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = '#B8293D';
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 10]);
        ctx.strokeRect(46, 46, w - 92, h - 92);
        ctx.setLineDash([]);
        ctx.fillStyle = '#B8293D';
        ctx.font = `700 24px 'Space Mono', monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('★ ADMIT ONE • CINEMA NO. 0428 ★', w / 2, 78);
        break;
      }

      case 'scrapbook-tape': {
        ctx.fillStyle = '#F2E5D2';
        ctx.fillRect(0, 0, w, h);
        // Subtle craft dots
        ctx.fillStyle = 'rgba(130, 96, 62, 0.14)';
        for (let y = 24; y < h; y += 32) {
          for (let x = 24; x < w; x += 32) {
            ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fill();
          }
        }
        // Spiral binder holes on left margin
        for (let y = 80; y < h - 60; y += 90) {
          ctx.fillStyle = '#4A3628';
          ctx.beginPath(); ctx.arc(28, y, 11, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#9E8D7C';
          ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(28, y); ctx.stroke();
        }
        break;
      }

      case 'celestial-tarot': {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#100C28');
        g.addColorStop(1, '#1E1547');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C16E';
        ctx.lineWidth = 5;
        roundRectPath(ctx, 24, 24, w - 48, h - 48, 22);
        ctx.stroke();
        ctx.lineWidth = 2;
        roundRectPath(ctx, 38, 38, w - 76, h - 76, 16);
        ctx.stroke();
        ctx.fillStyle = '#E6C16E';
        ctx.font = `700 22px 'Playfair Display', Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('✦ XVII • THE MOMENT ✦', w / 2, 70);
        break;
      }

      case 'terrazzo-bauhaus': {
        ctx.fillStyle = '#FBF7EF';
        ctx.fillRect(0, 0, w, h);
        // Bold geometric architectural blocks in outer margins
        ctx.fillStyle = '#FF4F8B';
        ctx.beginPath(); ctx.arc(0, 0, 120, 0, Math.PI / 2); ctx.fill();
        ctx.fillStyle = '#FFD23F';
        ctx.fillRect(w - 110, 0, 110, 70);
        ctx.fillStyle = '#2ED9C3';
        ctx.beginPath(); ctx.arc(w, h, 115, Math.PI, Math.PI * 1.5); ctx.fill();
        ctx.fillStyle = '#24123A';
        ctx.fillRect(0, h - 68, 120, 68);
        ctx.strokeStyle = '#24123A';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        break;
      }

      case 'wanted-poster': {
        const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, w * 0.85);
        g.addColorStop(0, '#F5E4C3');
        g.addColorStop(1, '#CFA972');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A2C16';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.lineWidth = 3;
        ctx.strokeRect(36, 36, w - 72, h - 72);
        ctx.fillStyle = '#4A2C16';
        ctx.font = `700 44px 'Playfair Display', Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('★ WANTED ★', w / 2, 74);
        break;
      }

      case 'cassette-jcard': {
        ctx.fillStyle = '#FBF5E6';
        ctx.fillRect(0, 0, w, h);
        // Classic 90s TDK horizontal stripes across top & bottom
        ['#D93829', '#F06A24', '#F5B82E', '#2A2321'].forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.fillRect(20, 18 + i * 13, w - 40, 9);
          ctx.fillRect(20, h - 68 + i * 13, w - 40, 9);
        });
        ctx.fillStyle = '#2A2321';
        ctx.font = `700 20px 'Space Mono', monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('90 MIN • HIGH BIAS TYPE II • STEREO', w / 2, 84);
        break;
      }

      case 'gameboy-pocket': {
        ctx.fillStyle = '#3C4048';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8F96A3';
        ctx.lineWidth = 6;
        roundRectPath(ctx, 22, 22, w - 44, h - 44, 26);
        ctx.stroke();
        // Top stereo bezel accent lines
        ctx.fillStyle = '#8B2252';
        ctx.fillRect(46, 38, w - 92, 6);
        ctx.fillStyle = '#2D3A8C';
        ctx.fillRect(46, 50, w - 92, 6);
        ctx.fillStyle = '#D7DCE6';
        ctx.font = `700 18px 'Space Mono', monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('DOT MATRIX WITH STEREO SOUND', w / 2, 76);
        // Red battery LED indicator
        ctx.fillStyle = '#FF3B4E';
        ctx.shadowColor = '#FF3B4E';
        ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(46, h / 2, 9, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
        break;
      }

      case 'passport-stamp': {
        ctx.fillStyle = '#F7F1E1';
        ctx.fillRect(0, 0, w, h);
        // Wavy security guilloche border lines
        ctx.strokeStyle = 'rgba(42, 77, 138, 0.22)';
        ctx.lineWidth = 2.5;
        for (let y = 26; y < h; y += 34) {
          ctx.beginPath();
          for (let x = 20; x <= w - 20; x += 40) {
            if (x === 20) ctx.moveTo(x, y);
            else ctx.quadraticCurveTo(x - 20, y + (x % 80 === 0 ? 10 : -10), x, y);
          }
          ctx.stroke();
        }
        // Circular airport ink stamps in outer corners
        [
          { cx: 66, cy: 58, col: '#C83E4D', txt: 'TYO' },
          { cx: w - 66, cy: 58, col: '#2A4D8A', txt: 'CDG' },
          { cx: 66, cy: h - 58, col: '#2D8A68', txt: 'NYC' }
        ].forEach(st => {
          ctx.save();
          ctx.strokeStyle = st.col;
          ctx.fillStyle = st.col;
          ctx.globalAlpha = 0.72;
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(st.cx, st.cy, 30, 0, Math.PI * 2); ctx.stroke();
          ctx.font = `700 16px 'Space Mono', monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(st.txt, st.cx, st.cy + 5);
          ctx.restore();
        });
        break;
      }

      case 'matchbook-vintage': {
        ctx.fillStyle = '#FAF2DF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8293D';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        // Textured dark striker strip at bottom edge
        ctx.fillStyle = '#382B24';
        ctx.fillRect(20, h - 54, w - 40, 34);
        ctx.fillStyle = '#8C705F';
        for (let x = 34; x < w - 34; x += 22) {
          ctx.fillRect(x, h - 48, 10, 22);
        }
        ctx.fillStyle = '#B8293D';
        ctx.font = `700 22px 'Playfair Display', Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('★ CLOSE COVER BEFORE STRIKING ★', w / 2, 62);
        break;
      }

      case 'kintsugi-gold': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#1B1D24');
        g.addColorStop(1, '#2B2E38');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Gold kintsugi fracture veins across margins
        const gold = ctx.createLinearGradient(0, 0, w, h);
        gold.addColorStop(0, '#C99B3B');
        gold.addColorStop(0.5, '#F9E498');
        gold.addColorStop(1, '#B8862D');
        ctx.strokeStyle = gold;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        [
          [[0, 120], [55, 165], [32, 240], [90, 290]],
          [[w, 160], [w - 58, 210], [w - 30, 310], [w - 86, 360]],
          [[140, 0], [190, 48], [260, 28], [310, 82]],
          [[w - 120, h], [w - 170, h - 56], [w - 240, h - 34], [w - 300, h - 80]]
        ].forEach(path => {
          ctx.beginPath();
          path.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
          ctx.stroke();
        });
        break;
      }

      case 'arcade-marquee': {
        ctx.fillStyle = '#0D061A';
        ctx.fillRect(0, 0, w, h);
        const mg = ctx.createLinearGradient(0, 18, w, 74);
        mg.addColorStop(0, '#FF4F8B');
        mg.addColorStop(0.5, '#7B5CFF');
        mg.addColorStop(1, '#2ED9C3');
        ctx.fillStyle = mg;
        roundRectPath(ctx, 26, 20, w - 52, 54, 14);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `700 24px 'Space Mono', monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('★ INSERT COIN • 1 CREDIT ★', w / 2, 55);
        break;
      }

      case 'candy-wrapper': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#FF80B5');
        g.addColorStop(0.5, '#FFD6EB');
        g.addColorStop(1, '#7CECE0');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Glossy diagonal foil sheen stripes
        ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
        for (let d = -h; d < w + h; d += 140) {
          ctx.beginPath();
          ctx.moveTo(d, 0); ctx.lineTo(d + 54, 0); ctx.lineTo(d + 54 - h * 0.4, h); ctx.lineTo(d - h * 0.4, h);
          ctx.closePath(); ctx.fill();
        }
        // Serrated wrapper zigzag top & bottom edge
        ctx.fillStyle = '#FF4F8B';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (let x = 0; x <= w; x += 36) ctx.lineTo(x, (x / 36) % 2 === 0 ? 22 : 6);
        ctx.lineTo(w, 0); ctx.closePath(); ctx.fill();
        break;
      }

      case 'pressed-flowers': {
        ctx.fillStyle = '#F8F4EA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C9BBA3';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        // Botanical specimen stems & blossoms pinned in corners
        [
          [52, 58, 0.4],
          [w - 52, 58, -0.4],
          [52, h - 58, -0.4],
          [w - 52, h - 58, 0.4]
        ].forEach(([fx, fy, rot]) => {
          ctx.save();
          ctx.translate(fx, fy);
          ctx.rotate(rot);
          ctx.strokeStyle = '#6A8E6E';
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(0, 28); ctx.stroke();
          drawBlossom(ctx, 0, -18, 16, '#C8A4FF');
          ctx.fillStyle = 'rgba(235, 215, 180, 0.85)';
          ctx.fillRect(-18, 6, 36, 12);
          ctx.restore();
        });
        break;
      }

      case 'instant-film-600': {
        ctx.fillStyle = '#F6F4EF';
        ctx.fillRect(0, 0, w, h);
        // Iconic 5-stripe spectrum ribbon down top-center/left margin
        const specCols = ['#FF4F8B', '#FF9671', '#FFD23F', '#2ED9C3', '#7B5CFF'];
        specCols.forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.fillRect(w / 2 - 45 + i * 18, 0, 18, 86);
        });
        ctx.strokeStyle = 'rgba(36, 18, 58, 0.14)';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        break;
      }

      case 'cyber-circuit': {
        ctx.fillStyle = '#07221B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4AF6A';
        ctx.fillStyle = '#FFD23F';
        ctx.lineWidth = 4;
        // PCB traces & gold solder pads along borders
        for (let x = 50; x < w - 40; x += 96) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 34); ctx.lineTo(x + 28, 54); ctx.stroke();
          ctx.beginPath(); ctx.arc(x + 28, 54, 7, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x, h - 34); ctx.lineTo(x + 28, h - 54); ctx.stroke();
          ctx.beginPath(); ctx.arc(x + 28, h - 54, 7, 0, Math.PI * 2); ctx.fill();
        }
        break;
      }

      case 'stained-denim': {
        const dg = ctx.createLinearGradient(0, 0, w, h);
        dg.addColorStop(0, '#223A5E');
        dg.addColorStop(0.5, '#1B2F4D');
        dg.addColorStop(1, '#28456E');
        ctx.fillStyle = dg;
        ctx.fillRect(0, 0, w, h);
        // Subtle diagonal twill weave
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 3;
        for (let d = -h; d < w + h; d += 22) {
          ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + h, h); ctx.stroke();
        }
        // Double golden-amber saddle stitching
        ctx.strokeStyle = '#F2A93B';
        ctx.lineWidth = 4;
        ctx.setLineDash([14, 10]);
        roundRectPath(ctx, 22, 22, w - 44, h - 44, 18); ctx.stroke();
        roundRectPath(ctx, 32, 32, w - 64, h - 64, 14); ctx.stroke();
        ctx.setLineDash([]);
        // Copper corner rivets
        [[46, 46], [w - 46, 46], [46, h - 46], [w - 46, h - 46]].forEach(([rx, ry]) => {
          ctx.fillStyle = '#D97B43';
          ctx.beginPath(); ctx.arc(rx, ry, 14, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#8C441B';
          ctx.beginPath(); ctx.arc(rx, ry, 5, 0, Math.PI * 2); ctx.fill();
        });
        break;
      }

      case 'synth-grid-3d': {
        const sg = ctx.createLinearGradient(0, 0, 0, h);
        sg.addColorStop(0, '#0B041D');
        sg.addColorStop(0.65, '#2A0845');
        sg.addColorStop(1, '#5B1169');
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, w, h);
        // Stars at top
        ctx.fillStyle = '#FFFFFF';
        for (let i = 0; i < 36; i++) {
          ctx.beginPath(); ctx.arc(((i * 197) % (w - 40)) + 20, ((i * 89) % 240) + 16, 2 + (i % 2), 0, Math.PI * 2); ctx.fill();
        }
        // Perspective neon magenta wireframe floor at bottom
        ctx.strokeStyle = 'rgba(255, 79, 139, 0.55)';
        ctx.lineWidth = 2.5;
        const horizonY = h - 220;
        for (let y = horizonY; y <= h; y += 28) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        for (let i = -8; i <= 8; i++) {
          ctx.beginPath(); ctx.moveTo(w / 2 + i * 35, horizonY); ctx.lineTo(w / 2 + i * 160, h); ctx.stroke();
        }
        break;
      }

      case 'japanese-ukiyoe': {
        ctx.fillStyle = '#F7F0DC';
        ctx.fillRect(0, 0, w, h);
        // Vermilion rising sun disc in top-right corner margin
        ctx.fillStyle = '#D94336';
        ctx.beginPath(); ctx.arc(w - 64, 54, 34, 0, Math.PI * 2); ctx.fill();
        // Prussian-blue stylized wave crests along bottom
        ctx.fillStyle = '#1D4273';
        ctx.beginPath();
        ctx.moveTo(0, h); ctx.lineTo(w, h); ctx.lineTo(w, h - 68);
        for (let x = w; x >= 0; x -= 110) {
          ctx.quadraticCurveTo(x - 55, h - 110, x - 110, h - 68);
        }
        ctx.closePath(); ctx.fill();
        // Cream wave foam highlight
        ctx.strokeStyle = '#FFF7F2';
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let x = w; x >= 0; x -= 110) {
          if (x === w) ctx.moveTo(x, h - 68);
          ctx.quadraticCurveTo(x - 55, h - 110, x - 110, h - 68);
        }
        ctx.stroke();
        // Hanko red seal stamp
        ctx.fillStyle = '#C83228';
        roundRectPath(ctx, 42, 34, 38, 38, 6); ctx.fill();
        ctx.strokeStyle = '#F7F0DC';
        ctx.lineWidth = 3;
        ctx.strokeRect(49, 41, 24, 24);
        break;
      }

      case 'cinema-clapper': {
        ctx.fillStyle = '#191A1E';
        ctx.fillRect(0, 0, w, h);
        // Top director's clapper diagonal stripes
        ctx.save();
        ctx.beginPath(); ctx.rect(0, 0, w, 68); ctx.clip();
        ctx.fillStyle = '#FFF7F2';
        for (let x = -80; x < w + 80; x += 96) {
          ctx.beginPath();
          ctx.moveTo(x, 0); ctx.lineTo(x + 48, 0); ctx.lineTo(x + 12, 68); ctx.lineTo(x - 36, 68);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(24, 72); ctx.lineTo(w - 24, 72); ctx.stroke();
        ctx.fillStyle = '#D7DCE6';
        ctx.font = `700 18px 'Space Mono', monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('SCENE 01  •  TAKE 04  •  ROLL A', w / 2, h - 32);
        break;
      }

      case 'koi-pond': {
        const kg = ctx.createLinearGradient(0, 0, w, h);
        kg.addColorStop(0, '#0E4C4A');
        kg.addColorStop(1, '#146E6A');
        ctx.fillStyle = kg;
        ctx.fillRect(0, 0, w, h);
        // Soft water ripples
        ctx.strokeStyle = 'rgba(180, 248, 240, 0.25)';
        ctx.lineWidth = 3;
        [[64, 64], [w - 68, h - 68]].forEach(([rx, ry]) => {
          [26, 46, 66].forEach(r => { ctx.beginPath(); ctx.arc(rx, ry, r, 0, Math.PI * 2); ctx.stroke(); });
        });
        // Notched green lily pads in corners
        [[56, 56, 0.3], [w - 56, h - 56, 3.4]].forEach(([lx, ly, ang]) => {
          ctx.fillStyle = '#38A87A';
          ctx.beginPath(); ctx.moveTo(lx, ly); ctx.arc(lx, ly, 34, ang, ang + Math.PI * 1.78); ctx.closePath(); ctx.fill();
        });
        // Pink lotus blooms
        drawBlossom(ctx, w - 52, 52, 24, '#FF80B5', '#FFD23F');
        drawBlossom(ctx, 52, h - 52, 24, '#FF80B5', '#FFD23F');
        break;
      }

      case 'stained-terracotta': {
        ctx.fillStyle = '#FFF8EE';
        ctx.fillRect(0, 0, w, h);
        // Mediterranean Azulejo diamond tiles along top, bottom, and sides
        const ts = 48;
        for (let x = 0; x < w; x += ts) {
          [0, h - ts].forEach((ty) => {
            ctx.fillStyle = (x / ts) % 2 === 0 ? '#1C4E9C' : '#D96B38';
            ctx.fillRect(x, ty, ts, ts);
            ctx.fillStyle = '#F7C948';
            ctx.beginPath();
            ctx.moveTo(x + ts / 2, ty + 6); ctx.lineTo(x + ts - 6, ty + ts / 2);
            ctx.lineTo(x + ts / 2, ty + ts - 6); ctx.lineTo(x + 6, ty + ts / 2);
            ctx.closePath(); ctx.fill();
          });
        }
        ctx.strokeStyle = '#1C4E9C';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 54, w - 48, h - 108);
        break;
      }

      case 'comic-manga': {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        // Dramatic black radial manga speed lines around edges
        ctx.strokeStyle = '#141218';
        ctx.lineWidth = 4;
        const cx = w / 2, cy = h / 2;
        const maxR = Math.hypot(w, h);
        for (let i = 0; i < 64; i++) {
          const ang = (i * Math.PI * 2) / 64;
          const innerR = Math.min(w, h) * 0.44;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * innerR, cy + Math.sin(ang) * innerR);
          ctx.lineTo(cx + Math.cos(ang) * maxR, cy + Math.sin(ang) * maxR);
          ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        roundRectPath(ctx, 42, 42, w - 84, h - 84, 8); ctx.fill();
        ctx.strokeStyle = '#141218';
        ctx.lineWidth = 9;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        break;
      }

      case 'vinyl-jukebox': {
        const jg = ctx.createLinearGradient(0, 0, w, h);
        jg.addColorStop(0, '#2B0B26');
        jg.addColorStop(1, '#120514');
        ctx.fillStyle = jg;
        ctx.fillRect(0, 0, w, h);
        // Chrome & glowing neon jukebox arch tubes
        ctx.strokeStyle = '#D5DCEB';
        ctx.lineWidth = 10;
        roundRectPath(ctx, 20, 20, w - 40, h - 40, 34); ctx.stroke();
        ctx.strokeStyle = '#FF9671';
        ctx.shadowColor = '#FF9671';
        ctx.shadowBlur = 18;
        ctx.lineWidth = 5;
        roundRectPath(ctx, 34, 34, w - 68, h - 68, 26); ctx.stroke();
        ctx.shadowBlur = 0;
        drawSticker(ctx, 'music', 54, 54, 42, -0.1);
        drawSticker(ctx, 'music', w - 54, 54, 42, 0.1);
        break;
      }

      case 'magic-potion': {
        const mg = ctx.createLinearGradient(0, 0, 0, h);
        mg.addColorStop(0, '#17102E');
        mg.addColorStop(1, '#0F262B');
        ctx.fillStyle = mg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C9A24D';
        ctx.lineWidth = 5;
        roundRectPath(ctx, 24, 24, w - 48, h - 48, 22); ctx.stroke();
        // Glowing cyan arcane corner runes & sparkles
        ctx.fillStyle = '#2ED9C3';
        ctx.shadowColor = '#2ED9C3';
        ctx.shadowBlur = 14;
        [[50, 50], [w - 50, 50], [50, h - 50], [w - 50, h - 50]].forEach(([sx, sy]) => {
          drawFourPointStar(ctx, sx, sy, 18, 5); ctx.fill();
        });
        ctx.shadowBlur = 0;
        break;
      }

      case 'pixel-rpg-box': {
        const rg = ctx.createLinearGradient(0, 0, 0, h);
        rg.addColorStop(0, '#1A329E');
        rg.addColorStop(1, '#0B1654');
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, w, h);
        // Classic 16-bit double beveled white/silver pixel border
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = '#7AA2FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = '#FFD23F';
        ctx.font = `700 20px 'Space Mono', monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('★ LVL 99  •  HP 999/999 ★', w / 2, 68);
        break;
      }

      case 'origami-fold': {
        ctx.fillStyle = '#FFF9F2';
        ctx.fillRect(0, 0, w, h);
        const triCols = ['#FF9671', '#2ED9C3', '#7B5CFF', '#FFD23F', '#FF4F8B'];
        // Crisp folded paper triangles along top & bottom borders
        for (let x = 0, i = 0; x < w; x += 80, i++) {
          ctx.fillStyle = triCols[i % triCols.length];
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 80, 0); ctx.lineTo(x + 40, 48); ctx.closePath(); ctx.fill();
          ctx.fillStyle = triCols[(i + 2) % triCols.length];
          ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + 80, h); ctx.lineTo(x + 40, h - 48); ctx.closePath(); ctx.fill();
        }
        break;
      }

      case 'rainbow-prism-glass': {
        const pg = ctx.createLinearGradient(0, 0, w, h);
        pg.addColorStop(0, '#FFF5FA');
        pg.addColorStop(0.28, '#E6FBFF');
        pg.addColorStop(0.58, '#FFF9E2');
        pg.addColorStop(1, '#EFE8FF');
        ctx.fillStyle = pg;
        ctx.fillRect(0, 0, w, h);
        // Prismatic diagonal refraction beams across margins
        const beamCols = ['rgba(255,79,139,0.22)', 'rgba(46,217,195,0.24)', 'rgba(123,92,255,0.22)', 'rgba(255,210,63,0.25)'];
        beamCols.forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(i * 180, 0); ctx.lineTo(i * 180 + 95, 0);
          ctx.lineTo(i * 180 - 240, h); ctx.lineTo(i * 180 - 335, h);
          ctx.closePath(); ctx.fill();
        });
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 8;
        roundRectPath(ctx, 22, 22, w - 44, h - 44, 24); ctx.stroke();
        break;
      }

      case 'strawberry-shortcake': {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#FFF5F8');
        g.addColorStop(1, '#FFE0EB');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Whipped-cream frosting scallops along top & bottom
        ctx.fillStyle = '#FFFFFF';
        for (let x = 22; x < w + 22; x += 48) {
          ctx.beginPath(); ctx.arc(x, 22, 28, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x, h - 22, 28, 0, Math.PI * 2); ctx.fill();
        }
        // Colorful cake sprinkles in margins
        const spCols = ['#FF4F8B', '#2ED9C3', '#FFD23F', '#7B5CFF'];
        for (let i = 0; i < 44; i++) {
          ctx.save();
          ctx.fillStyle = spCols[i % spCols.length];
          ctx.translate(((i * 197) % (w - 40)) + 20, ((i * 313) % (h - 40)) + 20);
          ctx.rotate(i * 0.9);
          roundRectPath(ctx, -7, -3, 14, 6, 3); ctx.fill();
          ctx.restore();
        }
        break;
      }

      case 'boba-cafe': {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#FBF1E3');
        g.addColorStop(1, '#EED6B8');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Glossy brown tapioca pearls clustered along bottom & top margins
        for (let i = 0; i < 24; i++) {
          const px = 42 + ((i * 97) % (w - 84));
          const py = i % 2 === 0 ? h - 28 - (i % 3) * 14 : 28 + (i % 3) * 10;
          ctx.fillStyle = '#3B231A';
          ctx.beginPath(); ctx.arc(px, py, 13, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          ctx.beginPath(); ctx.arc(px - 4, py - 4, 4, 0, Math.PI * 2); ctx.fill();
        }
        break;
      }

      case 'teddy-picnic': {
        ctx.fillStyle = '#FFF5E8';
        ctx.fillRect(0, 0, w, h);
        const sq = 44;
        ctx.fillStyle = 'rgba(212, 154, 106, 0.28)';
        for (let x = 0; x < w; x += sq * 2) ctx.fillRect(x, 0, sq, h);
        for (let y = 0; y < h; y += sq * 2) ctx.fillRect(0, y, w, sq);
        ctx.fillStyle = '#FFF9F0';
        roundRectPath(ctx, 44, 44, w - 88, h - 88, 24); ctx.fill();
        ctx.strokeStyle = '#C9895B';
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 10]);
        roundRectPath(ctx, 44, 44, w - 88, h - 88, 24); ctx.stroke();
        ctx.setLineDash([]);
        break;
      }

      case 'bunny-clouds': {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#FFD6EC');
        g.addColorStop(0.5, '#EAF7FF');
        g.addColorStop(1, '#E6DEFF');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        for (let x = 24; x < w + 24; x += 84) {
          ctx.beginPath(); ctx.arc(x, 18, 40, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x + 12, h - 16, 42, 0, Math.PI * 2); ctx.fill();
        }
        break;
      }

      case 'froggy-garden': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#E9FBE5');
        g.addColorStop(1, '#CFF4D2');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6CC27A';
        ctx.lineWidth = 6;
        roundRectPath(ctx, 24, 24, w - 48, h - 48, 26); ctx.stroke();
        break;
      }

      case 'cat-cafe': {
        ctx.fillStyle = '#FFF3EA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFB38E';
        ctx.lineWidth = 5;
        roundRectPath(ctx, 24, 24, w - 48, h - 48, 24); ctx.stroke();
        // Pastel paw prints scattered in outer borders
        for (let i = 0; i < 16; i++) {
          const px = 44 + ((i * 157) % (w - 88));
          const py = i % 2 === 0 ? 44 : h - 44;
          drawSticker(ctx, 'paw', px, py, 28, (i % 3 - 1) * 0.3);
        }
        break;
      }

      case 'love-letter': {
        ctx.fillStyle = '#FFF5F7';
        ctx.fillRect(0, 0, w, h);
        // Romantic striped airmail / ribbon trim
        for (let x = 0; x < w; x += 64) {
          ctx.fillStyle = (x / 64) % 2 === 0 ? '#FF4F8B' : '#FFB6C9';
          ctx.fillRect(x, 0, 44, 14);
          ctx.fillRect(x, h - 14, 44, 14);
        }
        ctx.strokeStyle = '#F5B8C8';
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        break;
      }

      case 'tulip-bouquet': {
        ctx.fillStyle = '#FFFDF5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#A8D5A2';
        ctx.lineWidth = 4;
        roundRectPath(ctx, 26, 26, w - 52, h - 52, 22); ctx.stroke();
        break;
      }

      case 'starry-dreamcatch': {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#2B1F54');
        g.addColorStop(0.55, '#4A317A');
        g.addColorStop(1, '#754688');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 48; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#FFD23F' : '#FFD6EC';
          drawFourPointStar(ctx, ((i * 193) % (w - 40)) + 20, ((i * 277) % (h - 40)) + 20, 10 + (i % 3) * 3, 3);
          ctx.fill();
        }
        break;
      }

      case 'fairycore-mushroom': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#F4FAE8');
        g.addColorStop(1, '#E2F2D5');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Firefly glow dots
        for (let i = 0; i < 28; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#FFD23F' : '#FF80B5';
          ctx.globalAlpha = 0.65;
          ctx.beginPath(); ctx.arc(((i * 211) % (w - 40)) + 20, ((i * 307) % (h - 40)) + 20, 6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }

      case 'coquette-pearls': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#FFEBF2');
        g.addColorStop(0.5, '#FFF7FA');
        g.addColorStop(1, '#FFDDE9');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Double pearl-bead chain around outer border
        for (let x = 28; x < w - 16; x += 32) {
          [22, h - 22].forEach(py => {
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath(); ctx.arc(x, py, 8, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255, 79, 139, 0.25)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          });
        }
        for (let y = 44; y < h - 32; y += 32) {
          [22, w - 22].forEach(px => {
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath(); ctx.arc(px, y, 8, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255, 79, 139, 0.25)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          });
        }
        break;
      }

      case 'honey-pancakes': {
        ctx.fillStyle = '#FFF3CC';
        ctx.fillRect(0, 0, w, h);
        // Golden waffle grid lines
        ctx.strokeStyle = 'rgba(217, 148, 43, 0.25)';
        ctx.lineWidth = 3;
        for (let x = 28; x < w; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
        for (let y = 28; y < h; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
        // Golden honey drip along top edge
        ctx.fillStyle = '#FFB703';
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, 30);
        for (let x = w; x >= 0; x -= 64) {
          ctx.quadraticCurveTo(x - 16, 56 + ((x * 3) % 20), x - 32, 30);
          ctx.quadraticCurveTo(x - 48, 16, x - 64, 30);
        }
        ctx.closePath(); ctx.fill();
        break;
      }

      case 'mermaid-shell': {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#D7FCF7');
        g.addColorStop(0.5, '#EADFFF');
        g.addColorStop(1, '#FFE4F2');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Rising pearl bubbles along margins
        for (let i = 0; i < 24; i++) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
          ctx.strokeStyle = '#2ED9C3';
          ctx.lineWidth = 2;
          const bx = 36 + ((i * 173) % (w - 72));
          const by = 36 + ((i * 257) % (h - 72));
          ctx.beginPath(); ctx.arc(bx, by, 7 + (i % 4) * 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        break;
      }

      case 'cherry-soda': {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#FFE3EE');
        g.addColorStop(1, '#FFC7DC');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Effervescent fizz bubbles
        for (let i = 0; i < 36; i++) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
          ctx.beginPath();
          ctx.arc(((i * 181) % (w - 40)) + 20, ((i * 263) % (h - 40)) + 20, 5 + (i % 4) * 3, 0, Math.PI * 2);
          ctx.fill();
        }
        // Candy striped diner rim
        ctx.strokeStyle = '#FF4F8B';
        ctx.lineWidth = 6;
        roundRectPath(ctx, 22, 22, w - 44, h - 44, 24); ctx.stroke();
        break;
      }
    }
  }

  function drawFrameSlotTrim(ctx, frameId, slot, radius) {
    ctx.save();
    if (frameId === 'neon-glow') {
      ctx.strokeStyle = '#2ED9C3';
      ctx.shadowColor = '#2ED9C3';
      ctx.shadowBlur = 12;
      ctx.lineWidth = 4;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'comic-pop' || frameId === 'checkerboard') {
      ctx.strokeStyle = '#1D1229';
      ctx.lineWidth = 7;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'wedding-gold' || frameId === 'botanical-sage') {
      ctx.strokeStyle = '#C89F49';
      ctx.lineWidth = 3;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'polaroid' || frameId === 'classic-white') {
      ctx.strokeStyle = 'rgba(36, 18, 58, 0.1)';
      ctx.lineWidth = 2;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'y2k-chrome' || frameId === 'holographic') {
      ctx.strokeStyle = '#7B5CFF';
      ctx.lineWidth = 4;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'newspaper') {
      ctx.strokeStyle = '#2A2622';
      ctx.lineWidth = 3;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'arcade-pixel') {
      ctx.strokeStyle = '#2ED9C3';
      ctx.lineWidth = 5;
      ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);
    } else if (frameId === 'disco-fever') {
      ctx.strokeStyle = '#FFD23F';
      ctx.lineWidth = 4;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'cyber-hud') {
      ctx.strokeStyle = '#2ED9C3';
      ctx.lineWidth = 4;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'stained-glass') {
      ctx.strokeStyle = '#160B24';
      ctx.lineWidth = 10;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'kpop-photocard' || frameId === 'japanese-purikura') {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 8;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'scrapbook-tape') {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 10;
      ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);
      // Diagonal pastel washi tape on top-center edge (margin-only)
      ctx.fillStyle = 'rgba(255, 79, 139, 0.72)';
      ctx.save();
      ctx.translate(slot.x + slot.w / 2, slot.y - 4);
      ctx.rotate(-0.04);
      ctx.fillRect(-70, -14, 140, 26);
      ctx.restore();
    } else if (frameId === 'celestial-tarot') {
      ctx.strokeStyle = '#E6C16E';
      ctx.lineWidth = 4;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'terrazzo-bauhaus' || frameId === 'wanted-poster') {
      ctx.strokeStyle = frameId === 'wanted-poster' ? '#4A2C16' : '#24123A';
      ctx.lineWidth = 6;
      ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);
    } else if (frameId === 'kintsugi-gold' || frameId === 'cyber-circuit') {
      ctx.strokeStyle = '#E6C16E';
      ctx.lineWidth = 4;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'arcade-marquee') {
      ctx.strokeStyle = '#FF4F8B';
      ctx.shadowColor = '#FF4F8B';
      ctx.shadowBlur = 14;
      ctx.lineWidth = 5;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'gameboy-pocket') {
      ctx.strokeStyle = '#8F96A3';
      ctx.lineWidth = 5;
      ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);
    } else if (frameId === 'candy-wrapper' || frameId === 'rainbow-prism-glass') {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 7;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'stained-denim') {
      ctx.strokeStyle = '#F2A93B';
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 8]);
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (frameId === 'synth-grid-3d' || frameId === 'vinyl-jukebox') {
      ctx.strokeStyle = '#FF4F8B';
      ctx.shadowColor = '#FF4F8B';
      ctx.shadowBlur = 12;
      ctx.lineWidth = 4;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (frameId === 'comic-manga' || frameId === 'cinema-clapper') {
      ctx.strokeStyle = frameId === 'comic-manga' ? '#141218' : '#FFF7F2';
      ctx.lineWidth = 6;
      ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);
    } else if (frameId === 'pixel-rpg-box') {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 5;
      ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);
    } else if (frameId === 'magic-potion') {
      ctx.strokeStyle = '#2ED9C3';
      ctx.lineWidth = 4;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (['strawberry-shortcake', 'love-letter', 'coquette-pearls', 'cherry-soda'].includes(frameId)) {
      ctx.strokeStyle = '#FF4F8B';
      ctx.lineWidth = 4;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (['boba-cafe', 'teddy-picnic', 'honey-pancakes'].includes(frameId)) {
      ctx.strokeStyle = '#C9895B';
      ctx.lineWidth = 4;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (['froggy-garden', 'tulip-bouquet', 'fairycore-mushroom'].includes(frameId)) {
      ctx.strokeStyle = '#6CC27A';
      ctx.lineWidth = 4;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else if (['bunny-clouds', 'cat-cafe', 'mermaid-shell', 'starry-dreamcatch'].includes(frameId)) {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 6;
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
      ctx.stroke();
    } else {
      const spec = FRAME_SPEC_MAP.get(frameId);
      if (spec) {
        ctx.strokeStyle = spec.bdr === 'none' ? 'rgba(36, 18, 58, 0.14)' : spec.acc[0];
        ctx.lineWidth = spec.bdr === 'ink' ? 6 : 3.5;
        if (spec.bdr === 'neon') {
          ctx.shadowColor = spec.acc[0];
          ctx.shadowBlur = 12;
        }
        roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, radius);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawFrameForeground(ctx, frameId, layout) {
    const { w, h, footerRect } = layout;
    ctx.save();

    if (frameId === 'y2k-chrome' || frameId === 'holographic') {
      ctx.fillStyle = '#FFFFFF';
      drawFourPointStar(ctx, 52, 52, 22, 6); ctx.fill();
      drawFourPointStar(ctx, w - 52, 52, 20, 6); ctx.fill();
      drawFourPointStar(ctx, 52, h - 52, 20, 6); ctx.fill();
      drawFourPointStar(ctx, w - 52, h - 52, 24, 7); ctx.fill();
    } else if (frameId === 'floral-garden') {
      drawBlossom(ctx, 48, 48, 28, '#FF4F8B');
      drawBlossom(ctx, w - 48, 48, 26, '#FF9671');
      drawBlossom(ctx, 48, h - 48, 26, '#7B5CFF');
      drawBlossom(ctx, w - 48, h - 48, 30, '#FF4F8B');
    } else if (frameId === 'birthday-party') {
      drawSticker(ctx, 'balloon', 48, 56, 56, -0.15);
      drawSticker(ctx, 'balloon', w - 48, 56, 56, 0.15);
      drawSticker(ctx, 'party-hat', 54, h - 52, 54, -0.12);
      drawSticker(ctx, 'sparkle-gold', w - 54, h - 52, 50, 0);
    } else if (frameId === 'starry-night') {
      ctx.fillStyle = '#FFD23F';
      ctx.beginPath();
      ctx.arc(54, 50, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#11163A';
      ctx.beginPath();
      ctx.arc(63, 44, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF7F2';
      drawFourPointStar(ctx, w - 52, 50, 16, 4); ctx.fill();
    } else if (frameId === 'festive-lights') {
      const bulbColors = ['#FF4F8B', '#FFD23F', '#2ED9C3', '#FF9671', '#7B5CFF'];
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(20, 34);
      for (let x = 20; x < w - 20; x += 88) {
        ctx.quadraticCurveTo(x + 44, 48, x + 88, 34);
      }
      ctx.stroke();
      let idx = 0;
      for (let x = 64; x < w - 40; x += 88) {
        const c = bulbColors[idx++ % bulbColors.length];
        ctx.fillStyle = c;
        ctx.shadowColor = c;
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(x, 48, 12, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    } else if (frameId === 'comic-pop') {
      ctx.fillStyle = '#FF4F8B';
      drawFivePointStar(ctx, 50, 50, 26, 12); ctx.fill();
      ctx.fillStyle = '#2ED9C3';
      drawFivePointStar(ctx, w - 50, 50, 26, 12); ctx.fill();
    } else if (frameId === 'wedding-gold') {
      ctx.strokeStyle = '#C89F49';
      ctx.lineWidth = 3;
      [
        [48, 48, 1, 1],
        [w - 48, 48, -1, 1],
        [48, h - 48, 1, -1],
        [w - 48, h - 48, -1, -1]
      ].forEach(([cx, cy, sx, sy]) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy + sy * 28);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + sx * 28, cy);
        ctx.stroke();
      });
    } else if (frameId === 'ocean-waves') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      [[44, h - 42, 10], [66, h - 56, 6], [w - 46, h - 44, 11]].forEach(([bx, by, br]) => {
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (frameId === 'newspaper') {
      ctx.fillStyle = '#2A2622';
      ctx.font = `700 18px 'Space Mono', monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('VOL. 01 • SPECIAL EDITION • KEEPSAKE PRINT', w / 2, footerRect.y - 10);
    } else if (frameId === 'disco-fever') {
      drawSticker(ctx, 'disco', 52, 54, 52, 0);
      drawSticker(ctx, 'sparkle-gold', w - 52, 54, 48, 0.2);
    } else if (frameId === 'pastel-rainbow') {
      drawSticker(ctx, 'rainbow', 58, 52, 56, -0.15);
      drawSticker(ctx, 'sparkle-gold', w - 54, h - 52, 48, 0);
    } else if (frameId === 'botanical-sage') {
      ctx.fillStyle = '#6A8E6E';
      [[48, 48, 0.5], [w - 48, 48, -0.5], [48, h - 48, -0.5], [w - 48, h - 48, 0.5]].forEach(([lx, ly, rot]) => {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rot);
        ctx.beginPath(); ctx.ellipse(-10, 0, 14, 7, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(10, 0, 14, 7, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });
    } else if (frameId === 'gingham-picnic') {
      drawSticker(ctx, 'cherry', 50, 50, 48, -0.1);
      drawSticker(ctx, 'cherry', w - 50, h - 50, 48, 0.1);
    } else if (frameId === 'arcade-pixel') {
      ctx.fillStyle = '#FF4F8B';
      drawHeartShape(ctx, 56, h - 48, 28); ctx.fill();
      drawHeartShape(ctx, w - 56, h - 48, 28); ctx.fill();
    } else if (frameId === 'kpop-photocard') {
      drawSticker(ctx, 'bow', 54, 52, 52, -0.2);
      drawSticker(ctx, 'sparkle-gold', w - 52, 52, 48, 0);
      drawSticker(ctx, 'heart-pink', 52, h - 50, 44, -0.15);
      drawSticker(ctx, 'butterfly', w - 54, h - 50, 50, 0.15);
    } else if (frameId === 'japanese-purikura') {
      drawSticker(ctx, 'sparkle-gold', 56, 56, 54, 0);
      drawSticker(ctx, 'badge-cutie', w - 82, 54, 70, 0.12);
      drawSticker(ctx, 'rainbow', 70, h - 54, 60, -0.1);
      drawSticker(ctx, 'heart-pink', w - 54, h - 54, 48, 0.15);
    } else if (frameId === 'cyber-hud') {
      ctx.strokeStyle = '#FF4F8B';
      ctx.lineWidth = 4;
      [[42, 42, 1, 1], [w - 42, 42, -1, 1], [42, h - 42, 1, -1], [w - 42, h - 42, -1, -1]].forEach(([cx, cy, sx, sy]) => {
        ctx.beginPath(); ctx.moveTo(cx, cy + sy * 28); ctx.lineTo(cx, cy); ctx.lineTo(cx + sx * 28, cy); ctx.stroke();
      });
    } else if (frameId === 'celestial-tarot') {
      ctx.fillStyle = '#E6C16E';
      drawFourPointStar(ctx, 56, 56, 18, 5); ctx.fill();
      drawFourPointStar(ctx, w - 56, 56, 18, 5); ctx.fill();
      drawFourPointStar(ctx, 56, h - 56, 18, 5); ctx.fill();
      drawFourPointStar(ctx, w - 56, h - 56, 18, 5); ctx.fill();
    } else if (frameId === 'vinyl-sleeve') {
      ctx.fillStyle = '#FFF7F2';
      ctx.fillRect(w - 190, h - 86, 146, 44);
      ctx.fillStyle = '#191720';
      ctx.font = `700 18px 'Space Mono', monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('PURE VIBES', w - 117, h - 58);
    } else if (frameId === 'strawberry-shortcake') {
      // Cute strawberries in top & bottom corners
      [[50, 52], [w - 50, 52], [50, h - 52], [w - 50, h - 52]].forEach(([sx, sy]) => {
        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath(); ctx.ellipse(sx, sy + 4, 15, 18, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2ED9C3';
        ctx.beginPath(); ctx.ellipse(sx - 6, sy - 12, 8, 4, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(sx + 6, sy - 12, 8, 4, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFD23F';
        ctx.beginPath(); ctx.arc(sx - 4, sy + 2, 1.8, 0, Math.PI * 2); ctx.arc(sx + 5, sy + 6, 1.8, 0, Math.PI * 2); ctx.fill();
      });
    } else if (frameId === 'boba-cafe') {
      drawSticker(ctx, 'boba', 52, 54, 52, -0.15);
      drawSticker(ctx, 'boba', w - 52, 54, 52, 0.15);
      drawSticker(ctx, 'heart-pink', 50, h - 50, 38, -0.1);
      drawSticker(ctx, 'heart-pink', w - 50, h - 50, 38, 0.1);
    } else if (frameId === 'teddy-picnic') {
      // Cute code-drawn teddy bear faces in top corners
      [[56, 52], [w - 56, 52]].forEach(([bx, by]) => {
        ctx.fillStyle = '#B87344';
        ctx.beginPath(); ctx.arc(bx - 16, by - 14, 9, 0, Math.PI * 2); ctx.arc(bx + 16, by - 14, 9, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx, by, 20, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F7DEC2';
        ctx.beginPath(); ctx.ellipse(bx, by + 5, 9, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#24123A';
        ctx.beginPath(); ctx.arc(bx - 7, by - 4, 2.5, 0, Math.PI * 2); ctx.arc(bx + 7, by - 4, 2.5, 0, Math.PI * 2); ctx.arc(bx, by + 3, 3, 0, Math.PI * 2); ctx.fill();
      });
      drawSticker(ctx, 'heart-pink', 52, h - 50, 38, -0.1);
      drawSticker(ctx, 'heart-pink', w - 52, h - 50, 38, 0.1);
    } else if (frameId === 'bunny-clouds') {
      // Cute bunny heads in top corners
      [[56, 58], [w - 56, 58]].forEach(([bx, by]) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#FF96C5';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(bx - 8, by - 24, 6, 15, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(bx + 8, by - 24, 6, 15, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(bx, by, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FF80B5';
        ctx.beginPath(); ctx.arc(bx - 8, by + 4, 3.5, 0, Math.PI * 2); ctx.arc(bx + 8, by + 4, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#24123A';
        ctx.beginPath(); ctx.arc(bx - 5, by - 2, 2.2, 0, Math.PI * 2); ctx.arc(bx + 5, by - 2, 2.2, 0, Math.PI * 2); ctx.fill();
      });
    } else if (frameId === 'froggy-garden') {
      // Smiling pastel froggy faces in top corners
      [[56, 56], [w - 56, 56]].forEach(([fx, fy]) => {
        ctx.fillStyle = '#6CC27A';
        ctx.beginPath(); ctx.arc(fx - 11, fy - 12, 8, 0, Math.PI * 2); ctx.arc(fx + 11, fy - 12, 8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(fx, fy, 20, 15, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#24123A';
        ctx.beginPath(); ctx.arc(fx - 11, fy - 12, 3.2, 0, Math.PI * 2); ctx.arc(fx + 11, fy - 12, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FF80B5';
        ctx.beginPath(); ctx.arc(fx - 10, fy + 2, 3.5, 0, Math.PI * 2); ctx.arc(fx + 10, fy + 2, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#24123A'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(fx, fy + 1, 6, 0.2, Math.PI - 0.2); ctx.stroke();
      });
      drawBlossom(ctx, 50, h - 50, 20, '#FFFFFF', '#FFD23F');
      drawBlossom(ctx, w - 50, h - 50, 20, '#FFFFFF', '#FFD23F');
    } else if (frameId === 'cat-cafe') {
      // Cute kitty faces peeking from top corners
      [[56, 54], [w - 56, 54]].forEach(([cx, cy]) => {
        ctx.fillStyle = '#FF9671';
        ctx.beginPath(); ctx.moveTo(cx - 16, cy - 4); ctx.lineTo(cx - 18, cy - 24); ctx.lineTo(cx - 3, cy - 14); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx + 16, cy - 4); ctx.lineTo(cx + 18, cy - 24); ctx.lineTo(cx + 3, cy - 14); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FFF7F2';
        ctx.strokeStyle = '#FF9671'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(cx, cy, 18, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#24123A';
        ctx.beginPath(); ctx.arc(cx - 6, cy - 2, 2.3, 0, Math.PI * 2); ctx.arc(cx + 6, cy - 2, 2.3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FF4F8B';
        ctx.beginPath(); ctx.arc(cx, cy + 2, 2.6, 0, Math.PI * 2); ctx.fill();
      });
    } else if (frameId === 'love-letter') {
      // Crimson wax heart seal in bottom-right corner
      ctx.fillStyle = '#D92B5A';
      ctx.beginPath(); ctx.arc(w - 64, h - 58, 28, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#B01E46'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#FFF0F4';
      drawHeartShape(ctx, w - 64, h - 58, 22); ctx.fill();
      drawSticker(ctx, 'heart-pink', 52, 52, 40, -0.15);
      drawSticker(ctx, 'kiss', w - 54, 52, 44, 0.12);
    } else if (frameId === 'tulip-bouquet') {
      // Hand-drawn tulip blooms in all 4 corners
      [
        [50, 54, '#FF4F8B'], [w - 50, 54, '#FF9671'],
        [50, h - 50, '#7B5CFF'], [w - 50, h - 50, '#FF4F8B']
      ].forEach(([tx, ty, col]) => {
        ctx.strokeStyle = '#5CA86E'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(tx, ty + 6); ctx.lineTo(tx, ty + 24); ctx.stroke();
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(tx, ty, 13, 0, Math.PI);
        ctx.lineTo(tx - 13, ty - 12); ctx.lineTo(tx - 5, ty - 4);
        ctx.lineTo(tx, ty - 15); ctx.lineTo(tx + 5, ty - 4);
        ctx.lineTo(tx + 13, ty - 12);
        ctx.closePath(); ctx.fill();
      });
    } else if (frameId === 'starry-dreamcatch') {
      ctx.fillStyle = '#FFD23F';
      ctx.beginPath(); ctx.arc(56, 52, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2B1F54';
      ctx.beginPath(); ctx.arc(65, 46, 19, 0, Math.PI * 2); ctx.fill();
      drawSticker(ctx, 'sparkle-gold', w - 52, 52, 44, 0);
      drawSticker(ctx, 'sparkle-gold', 52, h - 52, 40, 0.2);
    } else if (frameId === 'fairycore-mushroom') {
      // Cute red-spotted toadstool mushrooms in corners
      [[54, 58], [w - 54, 58], [54, h - 50], [w - 54, h - 50]].forEach(([mx, my]) => {
        ctx.fillStyle = '#FFF3DF';
        roundRectPath(ctx, mx - 7, my - 2, 14, 20, 5); ctx.fill();
        ctx.fillStyle = '#FF4F6D';
        ctx.beginPath(); ctx.arc(mx, my, 20, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(mx - 7, my - 8, 3.5, 0, Math.PI * 2); ctx.arc(mx + 6, my - 10, 3, 0, Math.PI * 2); ctx.fill();
      });
    } else if (frameId === 'coquette-pearls') {
      drawSticker(ctx, 'bow', 54, 52, 52, -0.2);
      drawSticker(ctx, 'bow', w - 54, 52, 52, 0.2);
      drawSticker(ctx, 'heart-pink', 52, h - 50, 40, -0.15);
      drawSticker(ctx, 'heart-pink', w - 52, h - 50, 40, 0.15);
    } else if (frameId === 'honey-pancakes') {
      // Cute little bees in top corners
      [[54, 56], [w - 54, 56]].forEach(([bx, by]) => {
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.beginPath(); ctx.ellipse(bx - 6, by - 12, 8, 5, -0.5, 0, Math.PI * 2); ctx.ellipse(bx + 6, by - 12, 8, 5, 0.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFD23F';
        ctx.beginPath(); ctx.ellipse(bx, by, 13, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#24123A';
        ctx.fillRect(bx - 4, by - 8, 3, 16); ctx.fillRect(bx + 3, by - 8, 3, 16);
      });
    } else if (frameId === 'mermaid-shell') {
      // Scalloped pastel seashells in corners
      [[52, 54], [w - 52, 54], [52, h - 52], [w - 52, h - 52]].forEach(([sx, sy]) => {
        ctx.fillStyle = '#FFB6D5';
        ctx.beginPath(); ctx.arc(sx, sy + 6, 20, Math.PI, 0); ctx.lineTo(sx, sy + 14); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#FFF7F2'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sx, sy + 12); ctx.lineTo(sx - 10, sy - 6); ctx.moveTo(sx, sy + 12); ctx.lineTo(sx + 10, sy - 6); ctx.stroke();
      });
    } else if (frameId === 'cherry-soda') {
      drawSticker(ctx, 'cherry', 52, 54, 50, -0.15);
      drawSticker(ctx, 'cherry', w - 52, 54, 50, 0.15);
      drawSticker(ctx, 'sparkle-gold', 52, h - 50, 40, 0);
      drawSticker(ctx, 'sparkle-gold', w - 52, h - 50, 40, 0.2);
    } else {
      const spec = FRAME_SPEC_MAP.get(frameId);
      if (spec) drawThemedFrameFg(ctx, spec, layout);
    }

    ctx.restore();
  }

  /* =========================================================================
     9. SHARED COMPOSITION RENDERER (PREVIEW & >=1200PX EXPORT USE THIS!)
     ========================================================================= */

  function formatDisplayDate() {
    const d = new Date();
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function renderComposition(targetCanvas, config, options = {}) {
    const layout = getLayout(config.layoutId);
    const frame = getFrame(config.frameId);
    const scale = options.scale ?? 1;
    const showSelection = Boolean(options.showSelection);
    const photos = config.photos || [];
    const stickers = config.stickers || [];

    const outW = Math.round(layout.w * scale);
    const outH = Math.round(layout.h * scale);
    if (targetCanvas.width !== outW || targetCanvas.height !== outH) {
      targetCanvas.width = outW;
      targetCanvas.height = outH;
    }

    const ctx = targetCanvas.getContext('2d');
    ctx.save();
    ctx.clearRect(0, 0, outW, outH);
    ctx.scale(scale, scale);

    drawFrameBackground(ctx, frame.id, layout);

    layout.slots.forEach((slot, idx) => {
      const rawPhoto = photos[idx];
      ctx.save();
      roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, frame.slotRadius);
      ctx.clip();

      if (rawPhoto) {
        const processed = getFilteredPhoto(rawPhoto, idx, config.filterId || 'original', config.filterIntensity ?? 100);
        drawCoverImage(ctx, processed, slot.x, slot.y, slot.w, slot.h);
      } else {
        const pg = ctx.createLinearGradient(slot.x, slot.y, slot.x + slot.w, slot.y + slot.h);
        pg.addColorStop(0, '#FFE4EE');
        pg.addColorStop(1, '#E6DDFF');
        ctx.fillStyle = pg;
        ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

        ctx.fillStyle = 'rgba(36, 18, 58, 0.35)';
        ctx.font = `700 44px 'Fredoka', system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`POSE ${idx + 1}`, slot.x + slot.w / 2, slot.y + slot.h / 2);
      }
      ctx.restore();

      drawFrameSlotTrim(ctx, frame.id, slot, frame.slotRadius);
    });

    drawFrameForeground(ctx, frame.id, layout);

    const fr = layout.footerRect;
    const captionText = (config.caption || '').trim();
    const showDate = Boolean(config.showDate);
    const fontDef = CAPTION_FONTS.find(f => f.id === config.captionFont) || CAPTION_FONTS[0];

    let textColor = config.captionColor;
    if (!textColor || textColor === 'auto') {
      textColor = frame.darkText ? '#24123A' : '#FFF7F2';
    }

    ctx.save();
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const centerX = fr.x + fr.w / 2;
    const isPostcard = layout.id === 'postcard';

    if (captionText) {
      const baseFontSize = isPostcard ? 40 : 52;
      const fontSize = captionText.length > 26 ? Math.round(baseFontSize * 0.8) : baseFontSize;
      ctx.font = `700 ${fontSize}px ${fontDef.stack}`;
      ctx.fillText(captionText, centerX, fr.y + fr.h * (showDate ? 0.38 : 0.48), fr.w - 32);
    }

    if (showDate) {
      ctx.globalAlpha = 0.76;
      ctx.font = `600 ${isPostcard ? 22 : 26}px 'Nunito', system-ui, sans-serif`;
      ctx.fillText(formatDisplayDate(), centerX, fr.y + fr.h * (captionText ? 0.76 : 0.52));
      ctx.globalAlpha = 1;
    }
    ctx.restore();

    stickers.forEach((st) => {
      drawSticker(ctx, st.type, st.x, st.y, st.size, st.rotation);

      if (showSelection && st.uid === config.selectedStickerUid) {
        ctx.save();
        ctx.translate(st.x, st.y);
        ctx.rotate(st.rotation);
        const half = st.size / 2 + 12;
        ctx.strokeStyle = '#FF4F8B';
        ctx.lineWidth = 4;
        ctx.setLineDash([10, 8]);
        ctx.strokeRect(-half, -half, half * 2, half * 2);
        ctx.setLineDash([]);

        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.arc(-half, -half, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-half - 8, -half - 8); ctx.lineTo(-half + 8, -half + 8);
        ctx.moveTo(-half + 8, -half - 8); ctx.lineTo(-half - 8, -half + 8);
        ctx.stroke();

        ctx.fillStyle = '#2ED9C3';
        ctx.beginPath();
        ctx.arc(half, half, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#24123A';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(half, half, 9, 0.3, Math.PI * 1.75);
        ctx.stroke();

        ctx.restore();
      }
    });

    ctx.restore();
  }

  /* =========================================================================
     10. CODE-DRAWN SAMPLE STRIPS FOR HOME PAGE
     ========================================================================= */

  function createSamplePoseCanvas(palette, mood) {
    const c = document.createElement('canvas');
    c.width = 420;
    c.height = 340;
    const ctx = c.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 420, 340);
    bg.addColorStop(0, palette[0]);
    bg.addColorStop(1, palette[1]);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 420, 340);

    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath(); ctx.arc(70, 70, 42, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(350, 90, 56, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = palette[2];
    ctx.beginPath();
    ctx.ellipse(210, 320, 118, 92, 0, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = '#FFE0C8';
    ctx.beginPath();
    ctx.arc(210, 168, 74, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = palette[3];
    ctx.beginPath();
    ctx.arc(210, 142, 76, Math.PI * 0.96, Math.PI * 2.04);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 79, 139, 0.35)';
    ctx.beginPath(); ctx.ellipse(168, 184, 15, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(252, 184, 15, 9, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#24123A';
    ctx.strokeStyle = '#24123A';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    if (mood === 'wink') {
      ctx.beginPath(); ctx.arc(182, 165, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(238, 165, 11, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    } else if (mood === 'shades') {
      drawSticker(ctx, 'sunglasses', 210, 164, 120, 0);
    } else {
      ctx.beginPath(); ctx.arc(182, 165, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(238, 165, 8, 0, Math.PI * 2); ctx.fill();
    }

    ctx.beginPath();
    if (mood === 'silly') {
      ctx.arc(210, 192, 18, 0, Math.PI);
      ctx.stroke();
      ctx.fillStyle = '#FF4F8B';
      ctx.beginPath(); ctx.arc(216, 208, 10, 0, Math.PI); ctx.fill();
    } else {
      ctx.arc(210, 188, 22, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }

    return c;
  }

  function renderHomeSamples() {
    if (samplePhotoSets.length === 0) {
      samplePhotoSets.push(
        [
          createSamplePoseCanvas(['#FFD23F', '#FF9671', '#FF4F8B', '#24123A'], 'smile'),
          createSamplePoseCanvas(['#FF9671', '#FF4F8B', '#7B5CFF', '#3D1E6D'], 'wink'),
          createSamplePoseCanvas(['#FF4F8B', '#7B5CFF', '#2ED9C3', '#24123A'], 'shades')
        ],
        [
          createSamplePoseCanvas(['#7B5CFF', '#FF4F8B', '#2ED9C3', '#1B0D33'], 'smile'),
          createSamplePoseCanvas(['#2ED9C3', '#7B5CFF', '#FF4F8B', '#24123A'], 'silly'),
          createSamplePoseCanvas(['#FF4F8B', '#FFD23F', '#7B5CFF', '#18181D'], 'shades'),
          createSamplePoseCanvas(['#7B5CFF', '#2ED9C3', '#FFD23F', '#24123A'], 'wink')
        ],
        [
          createSamplePoseCanvas(['#B9F3E4', '#FFD6E7', '#7B5CFF', '#FF4F8B'], 'smile'),
          createSamplePoseCanvas(['#FFE5D6', '#E6DCFF', '#FF4F8B', '#24123A'], 'wink'),
          createSamplePoseCanvas(['#E6DCFF', '#B9F3E4', '#FF9671', '#3D1E6D'], 'silly'),
          createSamplePoseCanvas(['#FFD6E7', '#FFF3B0', '#2ED9C3', '#24123A'], 'smile')
        ]
      );
    }

    renderComposition($('sample-strip-1'), {
      layoutId: 'strip-3',
      frameId: 'retro-sunset',
      photos: samplePhotoSets[0],
      filterId: 'warm',
      filterIntensity: 55,
      stickers: [{ uid: 1, type: 'sparkle-gold', x: 1030, y: 180, size: 170, rotation: 0.2 }],
      caption: 'SUNSET VIBES',
      captionFont: 'fredoka',
      captionColor: 'auto',
      showDate: true
    }, { scale: 0.24 });

    renderComposition($('sample-strip-2'), {
      layoutId: 'strip-4',
      frameId: 'neon-glow',
      photos: samplePhotoSets[1],
      filterId: 'high-contrast',
      filterIntensity: 45,
      stickers: [{ uid: 2, type: 'badge-slay', x: 960, y: 920, size: 230, rotation: -0.15 }],
      caption: 'ARCADE NIGHT!',
      captionFont: 'fredoka',
      captionColor: '#2ED9C3',
      showDate: true
    }, { scale: 0.22 });

    renderComposition($('sample-strip-3'), {
      layoutId: 'grid-2x2',
      frameId: 'floral-garden',
      photos: samplePhotoSets[2],
      filterId: 'soft-glow',
      filterIntensity: 50,
      stickers: [{ uid: 3, type: 'heart-pink', x: 600, y: 690, size: 160, rotation: 0.1 }],
      caption: 'Spring Picnic',
      captionFont: 'caveat',
      captionColor: '#24123A',
      showDate: true
    }, { scale: 0.25 });
  }

  /* =========================================================================
     11. SETUP SCREEN UI & LIVE THUMBNAILS
     ========================================================================= */

  function drawLayoutMiniIcon(layoutId) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 56 56');
    svg.setAttribute('width', '46');
    svg.setAttribute('height', '46');
    svg.setAttribute('aria-hidden', 'true');

    const rect = (x, y, w, h, fill = 'var(--violet)') => {
      const r = document.createElementNS(svgNS, 'rect');
      r.setAttribute('x', x); r.setAttribute('y', y);
      r.setAttribute('width', w); r.setAttribute('height', h);
      r.setAttribute('rx', '3'); r.setAttribute('fill', fill);
      svg.appendChild(r);
    };

    if (layoutId === 'single-portrait') {
      rect(12, 6, 32, 44, 'var(--pink)');
    } else if (layoutId === 'strip-3') {
      rect(18, 4, 20, 13); rect(18, 20, 20, 13); rect(18, 36, 20, 13);
    } else if (layoutId === 'strip-4') {
      rect(19, 3, 18, 10); rect(19, 15, 18, 10); rect(19, 27, 18, 10); rect(19, 39, 18, 10);
    } else if (layoutId === 'grid-2x2') {
      rect(9, 8, 17, 18); rect(30, 8, 17, 18);
      rect(9, 30, 17, 18); rect(30, 30, 17, 18);
    } else if (layoutId === 'postcard') {
      rect(5, 11, 24, 34, 'var(--pink)');
      rect(32, 11, 19, 15, 'var(--aqua)');
      rect(32, 30, 19, 15, 'var(--aqua)');
    }
    return svg;
  }

  function applyFrameCategoryFilter(container) {
    if (!container) return;
    const q = (state.frameQuery || '').trim().toLowerCase();
    container.querySelectorAll('[data-frame-id]').forEach((btn) => {
      const catMatch = state.frameCategory === 'all' || btn.dataset.frameCat === state.frameCategory;
      const nameMatch = !q || (btn.dataset.frameName || '').toLowerCase().includes(q);
      btn.hidden = !(catMatch && nameMatch);
    });
    document.querySelectorAll('[data-frame-cat-btn]').forEach((b) => {
      b.classList.toggle('selected', b.dataset.frameCatBtn === state.frameCategory);
    });
  }

  function pickRandomFrame(onPick) {
    const q = (state.frameQuery || '').trim().toLowerCase();
    const pool = FRAMES.filter(f =>
      (state.frameCategory === 'all' || f.cat === state.frameCategory) &&
      (!q || f.name.toLowerCase().includes(q))
    );
    const list = pool.length > 0 ? pool : FRAMES;
    const choices = list.length > 1 ? list.filter(f => f.id !== state.frameId) : list;
    const pick = choices[Math.floor(Math.random() * choices.length)];
    if (pick) onPick(pick.id);
  }

  function buildFrameCategoryBar(catContainer, gridContainer) {
    if (!catContainer) return;
    catContainer.innerHTML = '';
    FRAME_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-pill';
      btn.dataset.frameCatBtn = cat.id;
      const count = cat.id === 'all' ? FRAMES.length : FRAMES.filter(f => f.cat === cat.id).length;
      btn.textContent = `${cat.label} (${count})`;
      if (state.frameCategory === cat.id) btn.classList.add('selected');
      btn.addEventListener('click', () => {
        state.frameCategory = cat.id;
        applyFrameCategoryFilter(dom.setupFramesGrid);
        applyFrameCategoryFilter(dom.studioFramesGrid);
      });
      catContainer.appendChild(btn);
    });
  }

  function buildFrameThumbnails(container, onSelect, useUserPhotos = false) {
    container.innerHTML = '';
    const layout = getLayout();
    const thumbScale = layout.id === 'strip-4' ? 0.055 : (layout.id === 'postcard' ? 0.06 : 0.075);
    const photosForThumb = useUserPhotos && state.photos.filter(Boolean).length > 0
      ? state.photos
      : (samplePhotoSets[0] || []);

    FRAMES.forEach((frame) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-card frame-thumb-card';
      btn.dataset.frameId = frame.id;
      btn.dataset.frameCat = frame.cat || 'classic';
      btn.dataset.frameName = frame.name;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(state.frameId === frame.id));
      if (state.frameId === frame.id) btn.classList.add('selected');

      const c = document.createElement('canvas');
      renderComposition(c, {
        layoutId: state.layoutId,
        frameId: frame.id,
        photos: photosForThumb,
        filterId: useUserPhotos ? state.filterId : 'original',
        filterIntensity: useUserPhotos ? state.filterIntensity : 100,
        stickers: [],
        caption: '',
        showDate: false
      }, { scale: thumbScale });

      const label = document.createElement('span');
      label.className = 'card-sub';
      label.style.fontWeight = '700';
      label.style.color = 'var(--text-main)';
      label.textContent = frame.name;

      btn.appendChild(c);
      btn.appendChild(label);
      btn.addEventListener('click', () => onSelect(frame.id));
      container.appendChild(btn);
    });
    applyFrameCategoryFilter(container);
  }

  function updateFrameSelectionUI() {
    document.querySelectorAll('[data-frame-id]').forEach((el) => {
      const active = el.dataset.frameId === state.frameId;
      el.classList.toggle('selected', active);
      el.setAttribute('aria-checked', String(active));
    });
  }

  function updateLayoutSelectionUI() {
    dom.setupLayoutsGrid.querySelectorAll('.choice-card').forEach((card) => {
      const sel = card.dataset.layoutId === state.layoutId;
      card.classList.toggle('selected', sel);
      card.setAttribute('aria-checked', String(sel));
    });
  }

  function renderSetupPreview() {
    const layout = getLayout();
    const frame = getFrame();
    renderComposition(dom.setupPreviewCanvas, {
      layoutId: state.layoutId,
      frameId: state.frameId,
      photos: [],
      filterId: 'original',
      filterIntensity: 100,
      stickers: [],
      caption: state.caption,
      captionFont: state.captionFont,
      captionColor: state.captionColor,
      showDate: state.showDate
    }, { scale: layout.id === 'strip-4' ? 0.16 : 0.24 });
    dom.setupSummaryText.textContent = `${layout.name} • ${frame.name} • ${state.timerSec}s timer`;
  }

  function initSetupUI() {
    dom.setupLayoutsGrid.innerHTML = '';
    if (dom.setupFrameCountBadge) {
      dom.setupFrameCountBadge.textContent = `${FRAMES.length} Styles`;
    }

    LAYOUTS.forEach((layout) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-card';
      btn.dataset.layoutId = layout.id;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(state.layoutId === layout.id));
      if (state.layoutId === layout.id) btn.classList.add('selected');

      const title = document.createElement('span');
      title.className = 'card-title';
      title.textContent = layout.name;

      const sub = document.createElement('span');
      sub.className = 'card-sub';
      sub.textContent = layout.desc;

      btn.appendChild(drawLayoutMiniIcon(layout.id));
      btn.appendChild(title);
      btn.appendChild(sub);

      btn.addEventListener('click', () => {
        state.layoutId = layout.id;
        updateLayoutSelectionUI();
        renderSetupPreview();
        buildFrameCategoryBar(dom.setupFrameCats, dom.setupFramesGrid);
    buildFrameCategoryBar(dom.studioFrameCats, dom.studioFramesGrid);
    buildFrameThumbnails(dom.setupFramesGrid, (fid) => {
          state.frameId = fid;
          updateFrameSelectionUI();
          renderSetupPreview();
        }, false);
      });
      dom.setupLayoutsGrid.appendChild(btn);
    });

    buildFrameCategoryBar(dom.setupFrameCats, dom.setupFramesGrid);
    buildFrameCategoryBar(dom.studioFrameCats, dom.studioFramesGrid);
    buildFrameThumbnails(dom.setupFramesGrid, (fid) => {
      state.frameId = fid;
      updateFrameSelectionUI();
      renderSetupPreview();
    });

    if (dom.setupFrameSearch) {
      dom.setupFrameSearch.addEventListener('input', () => {
        state.frameQuery = dom.setupFrameSearch.value;
        if (dom.studioFrameSearch) dom.studioFrameSearch.value = state.frameQuery;
        applyFrameCategoryFilter(dom.setupFramesGrid);
        applyFrameCategoryFilter(dom.studioFramesGrid);
      });
    }

    if (dom.studioFrameSearch) {
      dom.studioFrameSearch.addEventListener('input', () => {
        state.frameQuery = dom.studioFrameSearch.value;
        if (dom.setupFrameSearch) dom.setupFrameSearch.value = state.frameQuery;
        applyFrameCategoryFilter(dom.setupFramesGrid);
        applyFrameCategoryFilter(dom.studioFramesGrid);
      });
    }

    if (dom.setupRandomFrameBtn) {
      dom.setupRandomFrameBtn.addEventListener('click', () => {
        pickRandomFrame((fid) => {
          state.frameId = fid;
          updateFrameSelectionUI();
          renderSetupPreview();
          const card = dom.setupFramesGrid.querySelector(`[data-frame-id="${fid}"]`);
          if (card) card.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
        });
      });
    }

    if (dom.studioRandomFrameBtn) {
      dom.studioRandomFrameBtn.addEventListener('click', () => {
        pickRandomFrame((fid) => {
          state.frameId = fid;
          updateFrameSelectionUI();
          pushHistory();
          renderStudioCanvas();
          const card = dom.studioFramesGrid.querySelector(`[data-frame-id="${fid}"]`);
          if (card) card.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
        });
      });
    }

    dom.setupTimerRow.querySelectorAll('[data-timer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.timerSec = Number(btn.dataset.timer);
        dom.setupTimerRow.querySelectorAll('[data-timer]').forEach((b) => {
          const sel = b === btn;
          b.classList.toggle('selected', sel);
          b.setAttribute('aria-checked', String(sel));
        });
        dom.camTimerReadout.textContent = `Timer: ${state.timerSec}s`;
        renderSetupPreview();
      });
    });

    renderSetupPreview();
  }

  /* =========================================================================
     12. CAMERA ENGINE, CROP GUIDE, COUNTDOWN & ERROR HANDLING
     ========================================================================= */

  function stopCamera() {
    cancelSequence();
    if (state.stream) {
      state.stream.getTracks().forEach((t) => t.stop());
      state.stream = null;
    }
    dom.cameraVideo.srcObject = null;
  }

  function showCamOverlay(emoji, title, desc, actionLabel, actionFn, showCancel = false) {
    dom.camStateEmoji.textContent = emoji;
    dom.camStateTitle.textContent = title;
    dom.camStateDesc.textContent = desc;
    dom.camStateActionBtn.textContent = actionLabel;
    dom.camStateActionBtn.onclick = actionFn;
    dom.camStateCancelBtn.hidden = !showCancel;
    dom.cameraStateOverlay.classList.add('active');
  }

  function hideCamOverlay() {
    dom.cameraStateOverlay.classList.remove('active');
  }

  async function requestCamera() {
    if (!window.isSecureContext) {
      showCamOverlay(
        '🔒',
        'Camera needs a secure address',
        'Browsers only unlock the camera on HTTPS or localhost. Open this page via http://localhost or an https:// URL, then tap Try Again.',
        'Try Again',
        requestCamera
      );
      return false;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showCamOverlay(
        '🌐',
        'Browser not supported',
        'Camera capture requires a modern browser such as current Chrome, Safari, Firefox, or Edge.',
        'Try Again',
        requestCamera
      );
      return false;
    }

    stopCamera();
    showCamOverlay('📸', 'Starting camera...', 'Please allow camera access if your browser asks.', 'Retry', requestCamera);

    try {
      const videoConstraint = {
        width: { ideal: 1280 },
        height: { ideal: 960 }
      };
      if (state.videoDevices.length > 1 && state.videoDevices[state.deviceIndex]?.deviceId) {
        videoConstraint.deviceId = { exact: state.videoDevices[state.deviceIndex].deviceId };
      } else {
        videoConstraint.facingMode = { ideal: state.facingMode };
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: videoConstraint,
        audio: false
      });

      if (state.screen !== 'camera') {
        stream.getTracks().forEach((t) => t.stop());
        return false;
      }

      state.stream = stream;
      const video = dom.cameraVideo;
      video.setAttribute('playsinline', '');
      video.playsInline = true;
      video.muted = true;
      video.autoplay = true;
      video.srcObject = stream;
      video.onloadedmetadata = () => {
        if (video.videoWidth && video.videoHeight) {
          dom.cameraViewport.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
          updateCropGuide();
        }
      };
      await video.play().catch(() => {});

      try {
        const devs = await navigator.mediaDevices.enumerateDevices();
        state.videoDevices = devs.filter((d) => d.kind === 'videoinput');
      } catch (_) {}

      hideCamOverlay();
      updateCropGuide();
      updateCameraHUD();
      return true;
    } catch (err) {
      const name = err?.name || '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        showCamOverlay(
          '🚫',
          'Camera permission denied',
          'Click the camera or lock icon in your browser address bar, set Camera to Allow, and tap Try Again.',
          'Try Again',
          requestCamera
        );
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') {
        showCamOverlay(
          '🔍',
          'No camera found',
          'Make sure a webcam is connected and enabled in your system settings, then tap Try Again.',
          'Try Again',
          requestCamera
        );
      } else if (name === 'NotReadableError' || name === 'TrackStartError' || name === 'AbortError') {
        showCamOverlay(
          '⏳',
          'Camera is busy',
          'Another app or browser tab is currently using your camera. Close it and tap Try Again.',
          'Try Again',
          requestCamera
        );
      } else {
        showCamOverlay(
          '⚠️',
          'Could not start camera',
          err?.message || 'An unexpected camera error occurred. Please check permissions and try again.',
          'Try Again',
          requestCamera
        );
      }
      return false;
    }
  }

  function getNextTargetSlotIndex() {
    if (state.retakeTargetIndex !== null) return state.retakeTargetIndex;
    const layout = getLayout();
    for (let i = 0; i < layout.slots.length; i++) {
      if (!state.photos[i]) return i;
    }
    return layout.slots.length - 1;
  }

  function updateCropGuide() {
    const vp = dom.cameraViewport;
    const vw = vp.clientWidth;
    const vh = vp.clientHeight;
    if (!vw || !vh) return;

    const layout = getLayout();
    const slotIdx = getNextTargetSlotIndex();
    const slot = layout.slots[slotIdx] || layout.slots[0];
    const targetRatio = slot.w / slot.h;
    const viewRatio = vw / vh;

    let gw, gh;
    if (targetRatio > viewRatio) {
      gw = vw - 8;
      gh = gw / targetRatio;
    } else {
      gh = vh - 8;
      gw = gh * targetRatio;
    }

    const gx = (vw - gw) / 2;
    const gy = (vh - gh) / 2;
    const box = dom.cropGuideBox;
    box.style.left = `${gx}px`;
    box.style.top = `${gy}px`;
    box.style.width = `${gw}px`;
    box.style.height = `${gh}px`;
  }

  function updateCameraHUD() {
    const layout = getLayout();
    const total = layout.slots.length;
    const filledCount = state.photos.filter(Boolean).length;
    const targetIdx = getNextTargetSlotIndex();

    if (state.retakeTargetIndex !== null) {
      dom.shotCounterPill.textContent = `Retaking Shot ${targetIdx + 1} of ${total}`;
    } else {
      dom.shotCounterPill.textContent = `Shot ${Math.min(targetIdx + 1, total)} of ${total}`;
    }
    dom.posePromptPill.textContent = POSE_PROMPTS[targetIdx % POSE_PROMPTS.length];
    dom.camTimerReadout.textContent = `Timer: ${state.timerSec}s`;

    const allDone = filledCount === total && state.retakeTargetIndex === null;
    dom.cameraDoneBtn.disabled = !allDone || state.sequenceActive;
    dom.camRetakeAllBtn.disabled = filledCount === 0 || state.sequenceActive;
    dom.shutterBtn.disabled = state.sequenceActive || !state.stream || allDone;

    if (allDone) {
      dom.cameraSubStatus.textContent = 'All shots captured! Retake any shot or tap Customize Strip.';
    } else if (state.retakeTargetIndex !== null) {
      dom.cameraSubStatus.textContent = `Tap shutter to retake Shot ${state.retakeTargetIndex + 1}.`;
    } else {
      dom.cameraSubStatus.textContent = 'Line up inside the bright guide box and tap the shutter.';
    }

    renderShotsTray();
    updateCropGuide();
  }

  function renderShotsTray() {
    const layout = getLayout();
    const total = layout.slots.length;
    const targetIdx = getNextTargetSlotIndex();
    dom.shotsGrid.innerHTML = '';

    for (let i = 0; i < total; i++) {
      const cell = document.createElement('div');
      cell.className = 'shot-slot';
      const photo = state.photos[i];
      if (photo) cell.classList.add('filled');
      if (i === targetIdx && (!photo || state.retakeTargetIndex === i)) {
        cell.classList.add('current-target');
      }

      if (photo) {
        const img = document.createElement('img');
        img.src = photo.toDataURL('image/jpeg', 0.85);
        img.alt = `Captured pose ${i + 1}`;
        cell.appendChild(img);

        const retakeBtn = document.createElement('button');
        retakeBtn.type = 'button';
        retakeBtn.className = 'thumb-retake';
        retakeBtn.setAttribute('aria-label', `Retake shot ${i + 1}`);
        retakeBtn.title = `Retake shot ${i + 1}`;
        retakeBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>';
        retakeBtn.disabled = state.sequenceActive;
        retakeBtn.addEventListener('click', () => {
          state.retakeTargetIndex = state.retakeTargetIndex === i ? null : i;
          updateCameraHUD();
        });
        cell.appendChild(retakeBtn);
      } else {
        cell.textContent = `#${i + 1}`;
      }

      const badge = document.createElement('span');
      badge.className = 'shot-badge';
      badge.textContent = `${i + 1}/${total}`;
      cell.appendChild(badge);

      dom.shotsGrid.appendChild(cell);
    }
  }

  function captureFrameToSlot(slotIdx) {
    const video = dom.cameraVideo;
    const vw = video.videoWidth || 1280;
    const vh = video.videoHeight || 960;
    const layout = getLayout();
    const slot = layout.slots[slotIdx];
    const targetRatio = slot.w / slot.h;
    const videoRatio = vw / vh;

    let cropW = vw, cropH = vh, sx = 0, sy = 0;
    if (videoRatio > targetRatio) {
      cropW = vh * targetRatio;
      sx = (vw - cropW) / 2;
    } else {
      cropH = vw / targetRatio;
      sy = (vh - cropH) / 2;
    }

    const outW = Math.min(1200, Math.max(800, slot.w));
    const outH = Math.round(outW / targetRatio);
    const cap = document.createElement('canvas');
    cap.width = outW;
    cap.height = outH;
    const ctx = cap.getContext('2d');

    ctx.save();
    if (state.mirrored) {
      ctx.translate(outW, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, sx, sy, cropW, cropH, 0, 0, outW, outH);
    ctx.restore();

    state.photos[slotIdx] = cap;
    filteredPhotoCache.clear();
  }

  function triggerFlash() {
    dom.flashOverlay.classList.remove('flash-go');
    void dom.flashOverlay.offsetWidth;
    dom.flashOverlay.classList.add('flash-go');
  }

  function sleepInterruptible(ms, signal) {
    return new Promise((resolve, reject) => {
      if (signal.aborted) return reject(new Error('aborted'));
      const t = setTimeout(() => {
        signal.removeEventListener('abort', onAbort);
        resolve();
      }, ms);
      function onAbort() {
        clearTimeout(t);
        reject(new Error('aborted'));
      }
      signal.addEventListener('abort', onAbort, { once: true });
    });
  }

  async function runCountdown(seconds, signal) {
    const circumference = 326.73;
    dom.countdownOverlay.classList.add('active');
    const totalMs = seconds * 1000;
    const start = performance.now();
    let lastAnnounced = seconds + 1;

    while (true) {
      if (signal.aborted) {
        dom.countdownOverlay.classList.remove('active');
        throw new Error('aborted');
      }
      if (state.sequencePaused) {
        await sleepInterruptible(80, signal);
        continue;
      }
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, totalMs - elapsed);
      const ceilSec = Math.ceil(remaining / 1000);

      if (ceilSec !== lastAnnounced && ceilSec > 0) {
        lastAnnounced = ceilSec;
        dom.countdownNumber.textContent = String(ceilSec);
        dom.countdownNumber.style.animation = 'none';
        void dom.countdownNumber.offsetWidth;
        dom.countdownNumber.style.animation = '';
        SoundFX.beep(ceilSec === 1 ? 880 : 660, 0.11);
        announceSR(String(ceilSec));
      }

      const progress = Math.min(1, elapsed / totalMs);
      dom.countdownArc.style.strokeDashoffset = String(circumference * progress);

      if (remaining <= 0) break;
      await sleepInterruptible(40, signal);
    }

    dom.countdownOverlay.classList.remove('active');
  }

  function cancelSequence() {
    if (countdownAbort) {
      countdownAbort.abort();
      countdownAbort = null;
    }
    state.sequenceActive = false;
    state.sequencePaused = false;
    dom.countdownOverlay.classList.remove('active');
    dom.camCancelSeqBtn.hidden = true;
    if (dom.camStateTitle.textContent === 'Booth Paused') {
      hideCamOverlay();
    }
  }

  async function startCaptureSequence() {
    if (state.sequenceActive || !state.stream) return;
    const layout = getLayout();
    const total = layout.slots.length;
    const isSingleRetake = state.retakeTargetIndex !== null;

    state.sequenceActive = true;
    state.sequencePaused = false;
    countdownAbort = new AbortController();
    const signal = countdownAbort.signal;

    dom.camCancelSeqBtn.hidden = false;
    updateCameraHUD();

    try {
      let slotIdx = getNextTargetSlotIndex();
      while (slotIdx < total) {
        updateCameraHUD();
        await runCountdown(state.timerSec, signal);
        if (signal.aborted) break;

        announceSR('Smile!');
        SoundFX.shutter();
        triggerFlash();
        captureFrameToSlot(slotIdx);
        announceSR(`Photo ${slotIdx + 1} of ${total} captured`);

        if (isSingleRetake) {
          state.retakeTargetIndex = null;
          renderShotsTray();
          break;
        }

        let nextIdx = -1;
        for (let j = slotIdx + 1; j < total; j++) {
          if (!state.photos[j]) { nextIdx = j; break; }
        }
        if (nextIdx === -1) break;

        slotIdx = nextIdx;
        dom.shotCounterPill.textContent = `Shot ${slotIdx + 1} of ${total}`;
        dom.posePromptPill.textContent = POSE_PROMPTS[slotIdx % POSE_PROMPTS.length];
        renderShotsTray();
        updateCropGuide();
        await sleepInterruptible(1500, signal);
      }
    } catch (err) {
      if (err.message !== 'aborted') console.error(err);
    } finally {
      state.sequenceActive = false;
      state.sequencePaused = false;
      countdownAbort = null;
      dom.countdownOverlay.classList.remove('active');
      dom.camCancelSeqBtn.hidden = true;
      updateCameraHUD();
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.sequenceActive && !state.sequencePaused) {
      state.sequencePaused = true;
      showCamOverlay(
        '⏸️',
        'Booth Paused',
        'The countdown paused while this tab was hidden. Ready to pick up where you left off?',
        'Resume',
        () => {
          state.sequencePaused = false;
          hideCamOverlay();
        },
        true
      );
    }
  });

  dom.camStateCancelBtn.addEventListener('click', () => {
    cancelSequence();
    updateCameraHUD();
  });

  dom.camCancelSeqBtn.addEventListener('click', () => {
    cancelSequence();
    updateCameraHUD();
  });

  dom.shutterBtn.addEventListener('click', startCaptureSequence);

  dom.camMirrorBtn.addEventListener('click', () => {
    state.mirrored = !state.mirrored;
    dom.cameraVideo.classList.toggle('mirrored', state.mirrored);
    dom.camMirrorBtn.classList.toggle('is-active', state.mirrored);
    dom.camMirrorBtn.setAttribute('aria-pressed', String(state.mirrored));
  });

  dom.camMuteBtn.addEventListener('click', () => {
    state.muted = !state.muted;
    dom.camMuteBtn.classList.toggle('is-active', state.muted);
    dom.camMuteBtn.setAttribute('aria-pressed', String(state.muted));
    dom.muteIconOn.hidden = state.muted;
    dom.muteIconOff.hidden = !state.muted;
  });

  dom.camSwitchBtn.addEventListener('click', async () => {
    if (state.sequenceActive) return;
    if (state.videoDevices.length > 1) {
      state.deviceIndex = (state.deviceIndex + 1) % state.videoDevices.length;
    }
    state.facingMode = state.facingMode === 'user' ? 'environment' : 'user';
    state.mirrored = state.facingMode === 'user';
    dom.cameraVideo.classList.toggle('mirrored', state.mirrored);
    dom.camMirrorBtn.classList.toggle('is-active', state.mirrored);
    dom.camMirrorBtn.setAttribute('aria-pressed', String(state.mirrored));
    await requestCamera();
    if (state.videoDevices.length <= 1) {
      showToast('Switched camera mode (if your device has 1 camera, view stays the same)');
    }
  });

  dom.camRetakeAllBtn.addEventListener('click', async () => {
    if (state.photos.filter(Boolean).length === 0) return;
    const ok = await askConfirm('Retake all photos?', 'This will clear all captured shots on this strip so you can start fresh.', 'Yes, Retake All');
    if (!ok) return;
    state.photos = [];
    state.retakeTargetIndex = null;
    filteredPhotoCache.clear();
    updateCameraHUD();
  });

  window.addEventListener('resize', () => {
    if (state.screen === 'camera') updateCropGuide();
  });

  /* =========================================================================
     13. STUDIO SCREEN: TABS, UNDO/REDO/RESET, POINTER STICKER EDITOR
     ========================================================================= */

  function snapshotStudio() {
    return {
      frameId: state.frameId,
      filterId: state.filterId,
      filterIntensity: state.filterIntensity,
      stickers: state.stickers.map(s => ({ ...s })),
      caption: state.caption,
      captionFont: state.captionFont,
      captionColor: state.captionColor,
      showDate: state.showDate
    };
  }

  function applyStudioSnapshot(snap) {
    state.frameId = snap.frameId;
    state.filterId = snap.filterId;
    state.filterIntensity = snap.filterIntensity;
    state.stickers = snap.stickers.map(s => ({ ...s }));
    state.caption = snap.caption;
    state.captionFont = snap.captionFont;
    state.captionColor = snap.captionColor;
    state.showDate = snap.showDate;
    state.selectedStickerUid = null;
    syncStudioControlsUI();
    renderStudioCanvas();
  }

  function pushHistory() {
    const snap = snapshotStudio();
    history.stack = history.stack.slice(0, history.index + 1);
    history.stack.push(snap);
    if (history.stack.length > 40) history.stack.shift();
    history.index = history.stack.length - 1;
    updateUndoRedoButtons();
  }

  function resetHistory() {
    history.stack = [snapshotStudio()];
    history.index = 0;
    updateUndoRedoButtons();
  }

  function updateUndoRedoButtons() {
    dom.studioUndoBtn.disabled = history.index <= 0;
    dom.studioRedoBtn.disabled = history.index >= history.stack.length - 1;
  }

  function renderStudioCanvas() {
    const layout = getLayout();
    const previewScale = layout.id === 'strip-4' ? 0.38 : 0.5;
    if (dom.studioResPill) {
      dom.studioResPill.textContent = `${layout.w}×${layout.h} PNG`;
    }
    renderComposition(dom.studioCanvas, state, {
      scale: previewScale,
      showSelection: true
    });
    updateStickerInspector();
  }

  function updateStickerInspector() {
    const sel = state.stickers.find(s => s.uid === state.selectedStickerUid);
    dom.stickerInspector.classList.toggle('active', Boolean(sel));
  }

  function syncStudioControlsUI() {
    updateFrameSelectionUI();
    dom.filtersGrid.querySelectorAll('.chip-btn').forEach(b => {
      b.classList.toggle('selected', b.dataset.filterId === state.filterId);
    });
    dom.filterIntensity.value = String(state.filterIntensity);
    dom.filterIntensityVal.textContent = `${state.filterIntensity}%`;
    dom.captionInput.value = state.caption;
    dom.captionCount.textContent = `${state.caption.length} / 40`;
    dom.captionFontsGrid.querySelectorAll('.chip-btn').forEach(b => {
      b.classList.toggle('selected', b.dataset.fontId === state.captionFont);
    });
    dom.captionColorsRow.querySelectorAll('.swatch-btn').forEach(b => {
      b.classList.toggle('selected', b.dataset.colorVal === state.captionColor);
    });
    dom.showDateToggle.checked = state.showDate;
    updateStickerInspector();
  }

  function refreshStudioFrameThumbnails() {
    buildFrameThumbnails(dom.studioFramesGrid, (fid) => {
      state.frameId = fid;
      updateFrameSelectionUI();
      pushHistory();
      renderStudioCanvas();
    }, true);
  }

  function initStudioUI() {
    const tabBtns = document.querySelectorAll('.tab-btn[role="tab"]');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.setAttribute('aria-selected', String(b === btn)));
        document.querySelectorAll('.tab-panel').forEach(p => {
          p.classList.toggle('active', p.id === btn.getAttribute('aria-controls'));
        });
      });
    });

    refreshStudioFrameThumbnails();

    dom.filtersGrid.innerHTML = '';
    FILTERS.forEach(f => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip-btn';
      btn.dataset.filterId = f.id;

      const dot = document.createElement('span');
      dot.className = 'filter-dot';
      dot.style.background = f.swatch;
      dot.setAttribute('aria-hidden', 'true');

      const txt = document.createElement('span');
      txt.textContent = f.name;

      btn.appendChild(dot);
      btn.appendChild(txt);
      if (f.id === state.filterId) btn.classList.add('selected');

      btn.addEventListener('click', () => {
        state.filterId = f.id;
        syncStudioControlsUI();
        pushHistory();
        renderStudioCanvas();
        refreshStudioFrameThumbnails();
      });
      dom.filtersGrid.appendChild(btn);
    });

    dom.filterIntensity.addEventListener('input', () => {
      state.filterIntensity = Number(dom.filterIntensity.value);
      dom.filterIntensityVal.textContent = `${state.filterIntensity}%`;
      renderStudioCanvas();
    });
    dom.filterIntensity.addEventListener('change', () => {
      pushHistory();
      refreshStudioFrameThumbnails();
    });

    dom.stickersGrid.innerHTML = '';
    STICKERS.forEach(st => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-btn';
      btn.setAttribute('aria-label', `Add ${st.label} sticker`);
      btn.title = st.label;
      const c = document.createElement('canvas');
      c.width = 96;
      c.height = 96;
      drawSticker(c.getContext('2d'), st.id, 48, 48, 72, 0);
      btn.appendChild(c);

      btn.addEventListener('click', () => {
        const layout = getLayout();
        const offset = (state.stickers.length % 5 - 2) * 38;
        const item = {
          uid: nextStickerUid++,
          type: st.id,
          x: layout.w / 2 + offset,
          y: layout.h * 0.42 + offset,
          size: 190,
          rotation: 0
        };
        state.stickers.push(item);
        state.selectedStickerUid = item.uid;
        pushHistory();
        renderStudioCanvas();
      });
      dom.stickersGrid.appendChild(btn);
    });

    const mutateSelected = (fn) => {
      const s = state.stickers.find(x => x.uid === state.selectedStickerUid);
      if (!s) return;
      fn(s);
      pushHistory();
      renderStudioCanvas();
    };

    $('sticker-smaller-btn').addEventListener('click', () => mutateSelected(s => { s.size = Math.max(70, s.size - 24); }));
    $('sticker-bigger-btn').addEventListener('click', () => mutateSelected(s => { s.size = Math.min(460, s.size + 24); }));
    $('sticker-rot-left-btn').addEventListener('click', () => mutateSelected(s => { s.rotation -= Math.PI / 12; }));
    $('sticker-rot-right-btn').addEventListener('click', () => mutateSelected(s => { s.rotation += Math.PI / 12; }));
    $('sticker-layer-up-btn').addEventListener('click', () => {
      const idx = state.stickers.findIndex(x => x.uid === state.selectedStickerUid);
      if (idx >= 0 && idx < state.stickers.length - 1) {
        const [item] = state.stickers.splice(idx, 1);
        state.stickers.splice(idx + 1, 0, item);
        pushHistory();
        renderStudioCanvas();
      }
    });
    $('sticker-layer-down-btn').addEventListener('click', () => {
      const idx = state.stickers.findIndex(x => x.uid === state.selectedStickerUid);
      if (idx > 0) {
        const [item] = state.stickers.splice(idx, 1);
        state.stickers.splice(idx - 1, 0, item);
        pushHistory();
        renderStudioCanvas();
      }
    });
    $('sticker-delete-btn').addEventListener('click', () => {
      if (state.selectedStickerUid === null) return;
      state.stickers = state.stickers.filter(x => x.uid !== state.selectedStickerUid);
      state.selectedStickerUid = null;
      pushHistory();
      renderStudioCanvas();
    });

    dom.captionInput.addEventListener('input', () => {
      state.caption = dom.captionInput.value.slice(0, 40);
      dom.captionCount.textContent = `${state.caption.length} / 40`;
      renderStudioCanvas();
    });
    dom.captionInput.addEventListener('change', () => pushHistory());

    dom.captionFontsGrid.innerHTML = '';
    CAPTION_FONTS.forEach(f => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip-btn';
      btn.dataset.fontId = f.id;
      btn.textContent = f.name;
      btn.style.fontFamily = f.stack;
      if (f.id === state.captionFont) btn.classList.add('selected');
      btn.addEventListener('click', () => {
        state.captionFont = f.id;
        syncStudioControlsUI();
        pushHistory();
        renderStudioCanvas();
      });
      dom.captionFontsGrid.appendChild(btn);
    });

    dom.captionColorsRow.innerHTML = '';
    CAPTION_COLORS.forEach(col => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn';
      btn.dataset.colorVal = col.value;
      btn.setAttribute('aria-label', `Caption color: ${col.name}`);
      btn.title = col.name;
      if (col.value === 'auto') {
        btn.style.background = 'conic-gradient(#24123A 0deg 180deg, #FFF7F2 180deg 360deg)';
      } else {
        btn.style.background = col.value;
      }
      if (col.value === state.captionColor) btn.classList.add('selected');
      btn.addEventListener('click', () => {
        state.captionColor = col.value;
        syncStudioControlsUI();
        pushHistory();
        renderStudioCanvas();
      });
      dom.captionColorsRow.appendChild(btn);
    });

    dom.showDateToggle.addEventListener('change', () => {
      state.showDate = dom.showDateToggle.checked;
      pushHistory();
      renderStudioCanvas();
    });

    dom.studioUndoBtn.addEventListener('click', () => {
      if (history.index > 0) {
        history.index--;
        applyStudioSnapshot(history.stack[history.index]);
        updateUndoRedoButtons();
      }
    });

    dom.studioRedoBtn.addEventListener('click', () => {
      if (history.index < history.stack.length - 1) {
        history.index++;
        applyStudioSnapshot(history.stack[history.index]);
        updateUndoRedoButtons();
      }
    });

    $('studio-reset-btn').addEventListener('click', () => {
      state.filterId = 'original';
      state.filterIntensity = 100;
      state.stickers = [];
      state.selectedStickerUid = null;
      state.caption = '';
      state.captionFont = 'fredoka';
      state.captionColor = 'auto';
      state.showDate = true;
      syncStudioControlsUI();
      pushHistory();
      renderStudioCanvas();
      refreshStudioFrameThumbnails();
      showToast('Studio edits reset (Undo available)');
    });

    let dragMode = null;
    let dragStart = null;
    let dragMoved = false;

    function clientToLayoutCoords(e) {
      const rect = dom.studioCanvas.getBoundingClientRect();
      const layout = getLayout();
      return {
        x: ((e.clientX - rect.left) / rect.width) * layout.w,
        y: ((e.clientY - rect.top) / rect.height) * layout.h
      };
    }

    function localStickerPoint(st, pt) {
      const dx = pt.x - st.x;
      const dy = pt.y - st.y;
      const cos = Math.cos(-st.rotation);
      const sin = Math.sin(-st.rotation);
      return {
        lx: dx * cos - dy * sin,
        ly: dx * sin + dy * cos
      };
    }

    dom.studioCanvas.addEventListener('pointerdown', (e) => {
      const pt = clientToLayoutCoords(e);
      const sel = state.stickers.find(s => s.uid === state.selectedStickerUid);

      if (sel) {
        const half = sel.size / 2 + 12;
        const { lx, ly } = localStickerPoint(sel, pt);

        if (Math.hypot(lx - (-half), ly - (-half)) <= 36) {
          state.stickers = state.stickers.filter(s => s.uid !== sel.uid);
          state.selectedStickerUid = null;
          pushHistory();
          renderStudioCanvas();
          return;
        }

        if (Math.hypot(lx - half, ly - half) <= 38) {
          dragMode = 'transform';
          dragMoved = false;
          dragStart = {
            uid: sel.uid,
            baseAngle: Math.atan2(pt.y - sel.y, pt.x - sel.x) - sel.rotation,
            baseDist: Math.max(20, Math.hypot(pt.x - sel.x, pt.y - sel.y)),
            baseSize: sel.size
          };
          dom.studioCanvas.setPointerCapture(e.pointerId);
          return;
        }
      }

      let hit = null;
      for (let i = state.stickers.length - 1; i >= 0; i--) {
        const s = state.stickers[i];
        const { lx, ly } = localStickerPoint(s, pt);
        const half = s.size / 2 + 12;
        if (Math.abs(lx) <= half && Math.abs(ly) <= half) {
          hit = s;
          break;
        }
      }

      if (hit) {
        state.selectedStickerUid = hit.uid;
        dragMode = 'move';
        dragMoved = false;
        dragStart = { uid: hit.uid, offX: pt.x - hit.x, offY: pt.y - hit.y };
        dom.studioCanvas.setPointerCapture(e.pointerId);
        $('tab-stickers').click();
        renderStudioCanvas();
      } else if (state.selectedStickerUid !== null) {
        state.selectedStickerUid = null;
        renderStudioCanvas();
      }
    });

    dom.studioCanvas.addEventListener('pointermove', (e) => {
      if (!dragMode || !dragStart) return;
      const st = state.stickers.find(s => s.uid === dragStart.uid);
      if (!st) return;
      const pt = clientToLayoutCoords(e);
      const layout = getLayout();
      dragMoved = true;

      if (dragMode === 'move') {
        st.x = Math.max(30, Math.min(layout.w - 30, pt.x - dragStart.offX));
        st.y = Math.max(30, Math.min(layout.h - 30, pt.y - dragStart.offY));
      } else if (dragMode === 'transform') {
        const dist = Math.max(20, Math.hypot(pt.x - st.x, pt.y - st.y));
        const angle = Math.atan2(pt.y - st.y, pt.x - st.x);
        st.size = Math.max(70, Math.min(480, dragStart.baseSize * (dist / dragStart.baseDist)));
        st.rotation = angle - dragStart.baseAngle;
      }
      renderStudioCanvas();
    });

    const endPointerDrag = (e) => {
      if (!dragMode) return;
      if (dragMoved) pushHistory();
      dragMode = null;
      dragStart = null;
      try { dom.studioCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
    };
    dom.studioCanvas.addEventListener('pointerup', endPointerDrag);
    dom.studioCanvas.addEventListener('pointercancel', endPointerDrag);

    dom.studioCanvas.addEventListener('keydown', (e) => {
      const st = state.stickers.find(s => s.uid === state.selectedStickerUid);
      if (!st) return;
      const step = e.shiftKey ? 32 : 12;
      let handled = true;
      if (e.key === 'ArrowLeft') st.x -= step;
      else if (e.key === 'ArrowRight') st.x += step;
      else if (e.key === 'ArrowUp') st.y -= step;
      else if (e.key === 'ArrowDown') st.y += step;
      else if (e.key === '[' || e.key === ',') st.rotation -= Math.PI / 16;
      else if (e.key === ']' || e.key === '.') st.rotation += Math.PI / 16;
      else if (e.key === '+' || e.key === '=') st.size = Math.min(480, st.size + 20);
      else if (e.key === '-' || e.key === '_') st.size = Math.max(70, st.size - 20);
      else if (e.key === 'Delete' || e.key === 'Backspace') {
        state.stickers = state.stickers.filter(s => s.uid !== st.uid);
        state.selectedStickerUid = null;
      } else if (e.key === 'Escape') {
        state.selectedStickerUid = null;
      } else {
        handled = false;
      }
      if (handled) {
        e.preventDefault();
        pushHistory();
        renderStudioCanvas();
      }
    });
  }

  /* =========================================================================
     14. FINAL SCREEN, CONFETTI, >=1200PX PNG EXPORT & SHARE
     ========================================================================= */

  function launchConfetti() {
    dom.confettiLayer.innerHTML = '';
    if (reducedMotion()) return;
    const colors = ['#FF4F8B', '#7B5CFF', '#FFD23F', '#2ED9C3', '#FF9671'];
    for (let i = 0; i < 42; i++) {
      const el = document.createElement('span');
      el.className = 'confetti-piece';
      el.style.left = `${Math.random() * 100}%`;
      el.style.background = colors[i % colors.length];
      el.style.setProperty('--dx', `${(Math.random() - 0.5) * 220}px`);
      el.style.setProperty('--rot', `${360 + Math.random() * 540}deg`);
      el.style.animationDelay = `${Math.random() * 0.35}s`;
      dom.confettiLayer.appendChild(el);
    }
    setTimeout(() => { dom.confettiLayer.innerHTML = ''; }, 3000);
  }

  function renderFinalPreview() {
    const layout = getLayout();
    const previewScale = layout.id === 'strip-4' ? 0.38 : 0.5;
    renderComposition(dom.finalCanvas, state, {
      scale: previewScale,
      showSelection: false
    });
  }

  function playPrintAnimation() {
    renderFinalPreview();
    dom.saveStatusText.textContent = '';
    dom.printerStripWrap.classList.remove('rolling');
    void dom.printerStripWrap.offsetWidth;
    dom.printerStripWrap.classList.add('rolling');
    SoundFX.fanfare();
    launchConfetti();
  }

  function formatExportFilename() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const time = `${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
    return `flashbloom-${date}-${time}.png`;
  }

  async function generateExportBlob() {
    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise(res => setTimeout(res, 1500))
      ]);
    }

    const exportCanvas = document.createElement('canvas');
    renderComposition(exportCanvas, state, {
      scale: 1,
      showSelection: false
    });

    return new Promise((resolve) => {
      exportCanvas.toBlob((blob) => resolve(blob), 'image/png');
    });
  }

  $('final-download-btn').addEventListener('click', async () => {
    const btn = $('final-download-btn');
    btn.disabled = true;
    dom.downloadBtnLabel.textContent = 'Saving...';
    dom.saveStatusText.textContent = 'Saving...';

    try {
      const blob = await generateExportBlob();
      if (!blob) throw new Error('Could not encode PNG');
      const filename = formatExportFilename();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);

      dom.downloadBtnLabel.textContent = 'Saved!';
      dom.saveStatusText.textContent = `Saved! (${filename})`;
      showToast('Saved crisp PNG to your device!');
      setTimeout(() => {
        dom.downloadBtnLabel.textContent = 'Download PNG';
      }, 2400);
    } catch (err) {
      dom.saveStatusText.textContent = 'Could not save PNG.';
      dom.downloadBtnLabel.textContent = 'Download PNG';
      showToast('Export failed — please try again.');
    } finally {
      btn.disabled = false;
    }
  });

  $('final-share-btn').addEventListener('click', async () => {
    dom.saveStatusText.textContent = 'Preparing share...';
    try {
      const blob = await generateExportBlob();
      const filename = formatExportFilename();
      const file = new File([blob], filename, { type: 'image/png' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Flashbloom Photo',
          text: 'Strike a pose. Keep the moment.'
        });
        dom.saveStatusText.textContent = 'Shared!';
        return;
      }

      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        dom.saveStatusText.textContent = 'Copied photo to clipboard!';
        showToast('Share sheet not supported here — copied PNG to clipboard!');
        return;
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      dom.saveStatusText.textContent = 'Saved!';
      showToast('Share menu unavailable here — downloaded PNG instead.');
    } catch (err) {
      if (err?.name === 'AbortError') {
        dom.saveStatusText.textContent = '';
      } else {
        dom.saveStatusText.textContent = 'Share unavailable — try Download PNG.';
      }
    }
  });

  /* =========================================================================
     15. NAVIGATION & FLOW CONTROL
     ========================================================================= */

  function goToScreen(name) {
    const prev = state.screen;
    if (prev === 'camera' && name !== 'camera') {
      stopCamera();
    }
    state.screen = name;

    Object.entries(dom.screens).forEach(([k, sec]) => {
      sec.classList.toggle('active', k === name);
    });

    const showNav = name !== 'home';
    dom.progressNav.hidden = !showNav;
    const order = ['setup', 'camera', 'studio', 'final'];
    const activeIdx = order.indexOf(name);
    dom.progressNav.querySelectorAll('.step-pill').forEach((pill) => {
      const idx = order.indexOf(pill.dataset.step);
      pill.classList.toggle('active', idx === activeIdx);
      pill.classList.toggle('done', idx < activeIdx);
    });

    window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });

    if (name === 'setup') {
      updateLayoutSelectionUI();
      updateFrameSelectionUI();
      renderSetupPreview();
    } else if (name === 'camera') {
      updateCameraHUD();
      requestCamera();
    } else if (name === 'studio') {
      refreshStudioFrameThumbnails();
      syncStudioControlsUI();
      renderStudioCanvas();
    } else if (name === 'final') {
      playPrintAnimation();
    }
  }

  async function confirmLeavePhotosIfNeeded(targetScreen, clearPhotos = true) {
    const hasPhotos = state.photos.filter(Boolean).length > 0;
    if (hasPhotos && clearPhotos) {
      const ok = await askConfirm(
        'Delete your current photos?',
        'Going back here will erase the photos you took in this session.',
        'Yes, Clear Photos'
      );
      if (!ok) return;
      state.photos = [];
      state.retakeTargetIndex = null;
      state.stickers = [];
      state.selectedStickerUid = null;
      filteredPhotoCache.clear();
    }
    goToScreen(targetScreen);
  }

  $('start-booth-btn').addEventListener('click', () => goToScreen('setup'));
  $('brand-home-btn').addEventListener('click', () => confirmLeavePhotosIfNeeded('home', true));

  // Clicking a tilted sample strip opens Setup pre-selected with that look
  [
    { el: $('sample-strip-btn-1'), layoutId: 'strip-3', frameId: 'retro-sunset' },
    { el: $('sample-strip-btn-2'), layoutId: 'strip-4', frameId: 'neon-glow' },
    { el: $('sample-strip-btn-3'), layoutId: 'grid-2x2', frameId: 'floral-garden' }
  ].forEach(({ el, layoutId, frameId }) => {
    if (!el) return;
    el.addEventListener('click', () => {
      state.layoutId = layoutId;
      state.frameId = frameId;
      buildFrameCategoryBar(dom.setupFrameCats, dom.setupFramesGrid);
    buildFrameCategoryBar(dom.studioFrameCats, dom.studioFramesGrid);
    buildFrameThumbnails(dom.setupFramesGrid, (fid) => {
        state.frameId = fid;
        updateFrameSelectionUI();
        renderSetupPreview();
      }, false);
      goToScreen('setup');
    });
  });

  $('setup-back-btn').addEventListener('click', () => confirmLeavePhotosIfNeeded('home', true));
  $('setup-next-btn').addEventListener('click', () => goToScreen('camera'));
  $('setup-go-camera-btn').addEventListener('click', () => goToScreen('camera'));

  $('camera-back-btn').addEventListener('click', () => confirmLeavePhotosIfNeeded('setup', true));
  dom.cameraDoneBtn.addEventListener('click', () => {
    resetHistory();
    goToScreen('studio');
  });

  $('studio-back-btn').addEventListener('click', async () => {
    const ok = await askConfirm(
      'Go back to camera?',
      'You can keep your shots to retake individual poses, or clear them.',
      'Back to Camera'
    );
    if (ok) goToScreen('camera');
  });

  $('studio-finish-btn').addEventListener('click', () => {
    state.selectedStickerUid = null;
    goToScreen('final');
  });

  $('final-back-btn').addEventListener('click', () => goToScreen('studio'));
  $('final-edit-btn').addEventListener('click', () => goToScreen('studio'));
  $('final-start-over-btn').addEventListener('click', () => confirmLeavePhotosIfNeeded('setup', true));

  window.addEventListener('pagehide', stopCamera);

  window.__FLASHBLOOM__ = {
    getState: () => ({
      screen: state.screen,
      theme: state.theme,
      layoutId: state.layoutId,
      frameId: state.frameId,
      timerSec: state.timerSec,
      filterId: state.filterId,
      filterIntensity: state.filterIntensity,
      photoCount: state.photos.filter(Boolean).length,
      stickerCount: state.stickers.length,
      caption: state.caption,
      showDate: state.showDate
    }),
    renderComposition,
    getLayout,
    FRAMES
  };

  /* =========================================================================
     16. BOOTSTRAP
     ========================================================================= */

  renderHomeSamples();
  initSetupUI();
  initStudioUI();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      renderHomeSamples();
      if (state.screen === 'setup') renderSetupPreview();
      if (state.screen === 'studio') renderStudioCanvas();
      if (state.screen === 'final') renderFinalPreview();
    }).catch(() => {});
  }
})();

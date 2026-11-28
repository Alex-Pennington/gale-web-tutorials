export interface MascotPose {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  actionSummary: string;
  imageUrl: string;
  aspectLabel: string;
  educationalUse: string;
  lineNotes: string;
  defaultSlideHeading: string;
  defaultSlideBody: string;
}

export interface ColorSwatch {
  name: string;
  role: string;
  hex: string;
  rgb: string;
}

export const FULL_SHEET_URL = '/src/assets/images/mascot_model_sheet_1795881431114.jpg';

export const MASCOT_POSES: MascotPose[] = [
  {
    id: 'usb-drive',
    index: '01',
    title: 'Holding a USB Flash Drive',
    shortTitle: 'USB Flash Drive',
    actionSummary: 'Upright stance holding a portable flash drive at eye level with bright phosphor-traced edges.',
    imageUrl: '/src/assets/images/pose_usb_drive_1795881430457.jpg',
    aspectLabel: '1:1 Plate · Green CRT',
    educationalUse: 'Introducing removable storage, backups, and file transfer steps.',
    lineNotes: 'Bold ink contour mapped to peak P1 phosphor green with high-contrast glove silhouette.',
    defaultSlideHeading: 'Step 1. Prepare Your USB Flash Drive',
    defaultSlideBody: 'Hold the drive by its casing and keep the metal connector clean before inserting it into the terminal.',
  },
  {
    id: 'point-screen',
    index: '02',
    title: 'Pointing at a Computer Screen',
    shortTitle: 'Point at Screen',
    actionSummary: 'Three-quarter turn gesturing with an extended index finger toward a retro CRT workstation.',
    imageUrl: '/src/assets/images/pose_point_screen_1795881430976.jpg',
    aspectLabel: '1:1 Plate · Green CRT',
    educationalUse: 'Highlighting on-screen prompts, system settings, and terminal walkthroughs.',
    lineNotes: 'Clean sightline from mascot gaze to finger tip and CRT monitor center for immediate visual focus.',
    defaultSlideHeading: 'Step 2. Check the System Display',
    defaultSlideBody: 'Watch the monitor for the confirmation prompt before opening your files or adjusting hardware settings.',
  },
  {
    id: 'plug-cable',
    index: '03',
    title: 'Plugging a Cable into a Port',
    shortTitle: 'Plug Cable',
    actionSummary: 'Forward-leaning technician posture aligning a data cable connector into a desktop tower port.',
    imageUrl: '/src/assets/images/pose_plug_cable_1795881430909.jpg',
    aspectLabel: '1:1 Plate · Green CRT',
    educationalUse: 'Hardware assembly manuals, port identification, and safe cable seating instructions.',
    lineNotes: 'Stabilizing left hand anchors the chassis while right hand frames the connector alignment clearly.',
    defaultSlideHeading: 'Step 3. Seat the Data Cable Firmly',
    defaultSlideBody: 'Support the tower with one hand and align the connector straight into the matching front or rear port.',
  },
  {
    id: 'thumbs-up',
    index: '04',
    title: 'Giving a Cheerful Thumbs-Up',
    shortTitle: 'Thumbs-Up',
    actionSummary: 'Front-facing celebratory stance with a broad grin and an enthusiastic thumbs-up gesture.',
    imageUrl: '/src/assets/images/pose_thumbs_up_1795881431640.jpg',
    aspectLabel: '1:1 Plate · Green CRT',
    educationalUse: 'Completion screens, quiz feedback, safety check passed, and positive reinforcement.',
    lineNotes: 'Balanced symmetrical footing, crisp glove silhouette raised high for unmistakable readability.',
    defaultSlideHeading: 'Step 4. Setup Complete & Verified',
    defaultSlideBody: 'All connections are secure and your workstation is ready for everyday operation.',
  },
];

export const COLOR_SWATCHES: ColorSwatch[] = [
  {
    name: 'P1 Phosphor Peak',
    role: 'Primary Ink & Linework',
    hex: '#39FF74',
    rgb: '57, 255, 116',
  },
  {
    name: 'Phosphor Halo',
    role: 'High-Brightness Highlights',
    hex: '#8BFFAE',
    rgb: '139, 255, 174',
  },
  {
    name: 'Emerald Midtone',
    role: 'Jumpsuit & Hardware Fills',
    hex: '#1FA84D',
    rgb: '31, 168, 77',
  },
  {
    name: 'Deep CRT Shade',
    role: 'Shadow & Halftone Base',
    hex: '#0D4A21',
    rgb: '13, 74, 33',
  },
  {
    name: 'Panel Surface',
    role: 'Terminal Frame Backdrop',
    hex: '#08140A',
    rgb: '8, 20, 10',
  },
  {
    name: 'Cathode Black',
    role: 'CRT Screen Ground',
    hex: '#040A05',
    rgb: '4, 10, 5',
  },
];

export const DESIGN_SPECS = [
  { label: 'Display Tube', value: 'P1 Green Phosphor Monochrome' },
  { label: 'Character Era', value: '1950s Educational Cartoon' },
  { label: 'Outline Mapping', value: 'Black Ink -> #39FF74 Phosphor' },
  { label: 'Halftone Option', value: '4x4 Bayer Ordered Dither' },
  { label: 'Screen Ground', value: 'Cathode Black (#040A05)' },
  { label: 'Wardrobe Lock', value: 'Stepped Emerald Jumpsuit' },
];

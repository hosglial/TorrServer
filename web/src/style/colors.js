import { rgba } from 'polished'

// Direction A ("cinema"): neutral canvas, posters do the talking, one amber accent.
const palette = {
  light: {
    bg: '#f6f5f3',
    surface: '#ffffff',
    surface2: '#ecebe7',
    border: '#e2e0db',
    text: '#1c1c1e',
    muted: '#6e6d6a',
    accent: '#e08e0b',
    accentHover: '#c97d05',
    onAccent: '#2a1a00',
    placeholderLightness: '40%',
  },
  dark: {
    bg: '#111214',
    surface: '#1a1b1e',
    surface2: '#25262a',
    border: '#2c2d32',
    text: '#ececed',
    muted: '#8d8d93',
    accent: '#f5a524',
    accentHover: '#ffb84a',
    onAccent: '#2a1a00',
    placeholderLightness: '64%',
  },
}

const buildTheme = p => ({
  ui: p,
  app: {
    headerToggleColor: p.surface2,
    appSecondaryColor: p.bg,
    sidebarBGColor: p.surface,
    sidebarFillColor: p.text,
    paperColor: p.surface,
  },
  torrentCard: {
    accentCardColor: p.accent,
    buttonBGColor: p.surface2,
    cardPrimaryColor: p.surface,
    cardSecondaryColor: p.surface2,
  },
  dialogTorrentDetailsContent: {
    posterBGColor: p.surface2,
    gradientStartColor: p.surface,
    gradientEndColor: p.surface,
    chacheSectionBGColor: p.bg,
    widgetFontColor: p.text,
    titleFontColor: p.text,
    subNameFontColor: p.muted,
    torrentFilesSectionBGColor: p.surface,
  },
  detailedView: {
    gradientStartColor: p.surface,
    gradientEndColor: p.surface,
    cacheSectionBGColor: p.surface2,
  },
  addDialog: {
    gradientStartColor: p.surface,
    gradientEndColor: p.surface,
    fontColor: p.text,
    notificationErrorBGColor: '#c8463f',
    notificationSuccessBGColor: p.surface2,
    languageSwitchBGColor: p.surface2,
    languageSwitchFontColor: p.text,
    posterBGColor: p.surface2,
  },
  torrentFunctions: {
    fontColor: p.text,
  },
  table: {
    defaultPrimaryColor: p.surface2,
    defaultSecondaryColor: p.surface,
    defaultTertiaryColor: p.surface2,
  },
  settingsDialog: {
    contentBG: p.surface,
    footerBG: p.bg,
  },
})

export const themeColors = {
  light: buildTheme(palette.light),
  dark: buildTheme(palette.dark),
}

export const mainColors = {
  light: {
    primary: palette.light.accent,
    secondary: palette.light.accent,
    button: '#e4e2dd',
    labels: rgba(palette.light.text, 0.9),
  },
  dark: {
    primary: palette.dark.accent,
    secondary: palette.dark.accent,
    button: '#2f3035',
    labels: rgba(palette.dark.text, 0.9),
  },
}

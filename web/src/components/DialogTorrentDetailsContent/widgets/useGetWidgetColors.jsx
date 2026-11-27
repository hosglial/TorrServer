import { DarkModeContext } from 'components/App'
import { useContext } from 'react'
import { THEME_MODES } from 'style/materialUISetup'

const { LIGHT, DARK } = THEME_MODES

// One mid-tone hue per widget: used as the icon color and, faded, as the icon tile.
const shared = {
  downloadSpeed: { iconBGColor: '#3fb950', valueBGColor: '#3fb950' },
  uploadSpeed: { iconBGColor: '#4c9aff', valueBGColor: '#4c9aff' },
  peers: { iconBGColor: '#e3a008', valueBGColor: '#e3a008' },
  piecesCount: { iconBGColor: '#2bb3a3', valueBGColor: '#2bb3a3' },
  piecesLength: { iconBGColor: '#4c9aff', valueBGColor: '#4c9aff' },
  status: { iconBGColor: '#8d8d93', valueBGColor: '#8d8d93' },
  size: { iconBGColor: '#a371f7', valueBGColor: '#a371f7' },
  category: { iconBGColor: '#f0883e', valueBGColor: '#f0883e' },
}

const colors = { light: shared, dark: shared }

export default function useGetWidgetColors(widgetName) {
  const { isDarkMode } = useContext(DarkModeContext)
  const widgetColors = colors[isDarkMode ? DARK : LIGHT][widgetName]

  return widgetColors
}

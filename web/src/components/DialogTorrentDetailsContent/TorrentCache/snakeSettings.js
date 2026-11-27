import { rgba } from 'polished'
import { mainColors } from 'style/colors'

export const snakeSettings = {
  dark: {
    default: {
      borderWidth: 1,
      pieceSize: 14,
      gapBetweenPieces: 3,
      borderColor: '#34353b',
      completeColor: rgba(mainColors.dark.primary, 0.75),
      backgroundColor: '#25262a',
      progressColor: rgba(mainColors.dark.primary, 0.3),
      readerColor: '#ffffff',
      rangeColor: '#6b5a3c',
    },
    mini: {
      cacheMaxHeight: 340,
      borderWidth: 2,
      pieceSize: 23,
      gapBetweenPieces: 6,
      borderColor: '#34353b',
      completeColor: mainColors.dark.primary,
      backgroundColor: '#25262a',
      progressColor: '#25262a',
      readerColor: '#ffffff',
      rangeColor: '#6b5a3c',
    },
  },
  light: {
    default: {
      borderWidth: 1,
      pieceSize: 14,
      gapBetweenPieces: 3,
      borderColor: '#e2e0db',
      completeColor: mainColors.light.primary,
      backgroundColor: '#ffffff',
      progressColor: rgba(mainColors.light.primary, 0.35),
      readerColor: '#1c1c1e',
      rangeColor: '#f3d9a8',
    },
    mini: {
      cacheMaxHeight: 340,
      borderWidth: 2,
      pieceSize: 23,
      gapBetweenPieces: 6,
      borderColor: '#d8d5cf',
      completeColor: mainColors.light.primary,
      backgroundColor: '#ecebe7',
      progressColor: '#ecebe7',
      readerColor: '#1c1c1e',
      rangeColor: '#f3d9a8',
    },
  },
}

export const createGradient = (ctx, percentage, theme, snakeType) => {
  const { pieceSize, completeColor, progressColor } = snakeSettings[theme][snakeType]

  const gradient = ctx.createLinearGradient(0, pieceSize, 0, 0)
  gradient.addColorStop(0, completeColor)
  gradient.addColorStop(percentage / 100, completeColor)
  gradient.addColorStop(percentage / 100, progressColor)
  gradient.addColorStop(1, progressColor)

  return gradient
}

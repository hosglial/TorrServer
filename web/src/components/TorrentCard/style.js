import styled, { css } from 'styled-components'

export const TorrentCard = styled.div`
  content-visibility: auto;
  contain-intrinsic-height: auto 320px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
`

export const TorrentCardButtons = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 36px 8px 8px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0.45) 60%, rgba(0, 0, 0, 0));
  pointer-events: none;
  transition: opacity 0.18s ease, transform 0.18s ease;

  > * {
    pointer-events: auto;
  }

  @media (hover: hover) and (pointer: fine) {
    opacity: 0;
    transform: translateY(6px);
  }
`

// "More" sits in the poster's top-right corner, shown with the action buttons
export const CardMoreAction = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  backdrop-filter: blur(6px);
  transition: background 0.15s, opacity 0.18s ease;

  svg {
    width: 20px;
    height: 20px;
  }

  :hover {
    background: rgba(0, 0, 0, 0.7);
  }

  @media (hover: hover) and (pointer: fine) {
    opacity: 0;
  }
`

export const TorrentCardPoster = styled.div`
  ${({ isPoster, theme: { ui } }) => css`
    position: relative;
    aspect-ratio: 2 / 3;
    border-radius: 10px;
    overflow: hidden;
    background: ${ui.surface2};
    box-shadow: 0 0 0 1px ${ui.border};

    .poster-hit {
      all: unset;
      position: absolute;
      inset: 0;
      cursor: pointer;
      display: block;

      :focus-visible {
        outline: 2px solid ${ui.accent};
        outline-offset: -2px;
        border-radius: 10px;
      }
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.3s ease;
    }

    .poster-placeholder {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 14px;
      padding: 16px;
      background: hsla(var(--placeholder-hue), 45%, 50%, 0.16);
      color: hsl(var(--placeholder-hue), 45%, ${ui.placeholderLightness});
      text-align: center;
    }

    .poster-placeholder-letter {
      font-size: 56px;
      font-weight: 600;
      line-height: 1;
      opacity: 0.9;
    }

    .poster-placeholder-title {
      color: ${ui.muted};
      font-size: 12px;
      line-height: 1.3;
      font-weight: 500;
      word-break: break-word;
      display: -webkit-box;
      -webkit-line-clamp: 4;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    @media (hover: hover) and (pointer: fine) {
      :hover,
      :focus-within {
        ${TorrentCardButtons} {
          opacity: 1;
          transform: none;
        }

        ${CardMoreAction} {
          opacity: 1;
        }
      }

      :hover img {
        transform: scale(1.03);
      }
    }

    ${!isPoster &&
    css`
      background: ${ui.surface};
    `}
  `}
`

export const TorrentCardDescription = styled.div`
  ${({ theme: { ui } }) => css`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 0 2px;
    min-width: 0;

    .description-torrent-title {
      all: unset;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      line-height: 1.3;
      color: ${ui.text};
      word-break: break-word;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;

      :hover {
        color: ${ui.accent};
      }

      :focus-visible {
        outline: 2px solid ${ui.accent};
        outline-offset: 2px;
        border-radius: 4px;
      }
    }

    .description-meta {
      font-size: 12px;
      color: ${ui.muted};
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `}
`

// Primary action on the poster overlay (also used as the VideoPlayer trigger).
export const StyledButton = styled.button`
  ${({ theme: { ui } }) => css`
    flex: 1 1 auto;
    min-width: 0;
    height: 34px;
    border-radius: 999px;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 0 12px 0 8px;
    background: ${ui.accent};
    color: ${ui.onAccent};
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    transition: background 0.15s;

    svg {
      width: 20px;
      height: 20px;
      flex: none;
    }

    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .episode {
      flex: none;
      margin-left: 2px;
      font-weight: 500;
      opacity: 0.75;
      font-variant-numeric: tabular-nums;
    }

    :hover {
      background: ${ui.accentHover};
    }

    :disabled {
      cursor: wait;
      opacity: 0.75;
    }

    @media (max-width: 360px) {
      padding: 0 8px;
      font-size: 12px;
    }
  `}
`

export const IconAction = styled.button`
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: inline-grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
  backdrop-filter: blur(6px);
  transition: background 0.15s;

  svg {
    width: 20px;
    height: 20px;
  }

  :hover {
    background: rgba(255, 255, 255, 0.28);
  }
`

export const StatusIndicators = styled.span`
  ${({ color }) => css`
    position: absolute;
    top: 8px;
    left: 8px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: ${color};
    box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.35);
    pointer-events: none;
  `}
`

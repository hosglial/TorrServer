import { IconButton } from '@material-ui/core'
import { standaloneMedia } from 'style/standaloneMedia'
import styled, { css } from 'styled-components'

import { pwaFooterHeight } from './PWAFooter/style'

export const AppWrapper = styled.div`
  ${({ isDrawerOpen, theme: { ui } }) => css`
    height: 100%;
    background: ${ui.bg};
    color: ${ui.text};
    display: grid;
    grid-template-columns: ${isDrawerOpen ? '240px' : '60px'} 1fr;
    grid-template-rows: 60px 1fr;
    grid-template-areas:
      'head head'
      'side content';
    transition: grid-template-columns 195ms cubic-bezier(0.4, 0, 0.6, 1) 0ms;

    @media (max-width: 700px) {
      grid-template-columns: 0 1fr;
    }

    ${standaloneMedia(css`
      --pwa-header-height: 60px;
      grid-template-columns: 0 1fr;
      grid-template-rows: var(--pwa-header-height) minmax(0, 1fr) ${pwaFooterHeight}px;

      @media (max-width: 700px) {
        --pwa-header-height: 56px;
      }
    `)}
  `}
`

export const CenteredGrid = styled.div`
  display: grid;
  place-items: center;
  grid-area: content;
  place-self: center;

  ${standaloneMedia(css`
    width: 100vw;
  `)}
`

export const AppHeader = styled.div`
  ${({ theme: { ui } }) => css`
    background: ${ui.bg};
    color: ${ui.text};
    grid-area: head;
    display: grid;
    grid-auto-flow: column;
    align-items: center;
    grid-template-columns: repeat(2, max-content) 1fr;
    border-bottom: 1px solid ${ui.border};
    padding: 0 16px;
    z-index: 3;

    .app-title {
      font-weight: 600;
      font-size: 17px;
      letter-spacing: -0.2px;
    }

    .app-version {
      margin-left: 8px;
      font-size: 12px;
      color: ${ui.muted};
      font-weight: 400;

      @media (max-width: 500px) {
        display: none;
      }
    }

    ${standaloneMedia(css`
      grid-template-columns: max-content 1fr;
      position: fixed;
      width: 100%;
      height: var(--pwa-header-height);
    `)}
  `}
`
export const AppSidebarStyle = styled.div`
  ${({
    isDrawerOpen,
    theme: {
      ui,
      app: { sidebarBGColor, sidebarFillColor },
    },
  }) => css`
    grid-area: side;
    z-index: 2;
    overflow-x: hidden;
    border-right: 1px solid ${ui.border};
    background: ${sidebarBGColor};
    color: ${sidebarFillColor};
    white-space: nowrap;
    /* hide scrollbars */
    overflow-y: scroll;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* Internet Explorer 10+ */
    ::-webkit-scrollbar {
      display: none; /* Safari and Chrome */
      width: 0; /* Remove scrollbar space */
      background: transparent;
    }

    svg {
      fill: ${ui.muted};
    }

    .MuiListItem-button:hover svg {
      fill: ${sidebarFillColor};
    }

    .MuiDivider-root {
      background: ${ui.border};
    }

    @media (max-width: 700px) {
      position: fixed;
      top: 60px;
      left: 0;
      bottom: 0;
      width: 240px;
      transform: translateX(${isDrawerOpen ? '0' : '-100%'});
      transition: transform 195ms cubic-bezier(0.4, 0, 0.6, 1) 0ms;
      box-shadow: ${isDrawerOpen ? '2px 0 8px rgba(0,0,0,0.3)' : 'none'};
    }

    ${standaloneMedia(css`
      display: none;
    `)}
  `}
`
export const TorrentListWrapper = styled.div`
  grid-area: content;
  padding: 20px 24px 32px;
  overflow: auto;
  min-width: 0;

  @media (max-width: 700px) {
    padding: 12px 14px 24px;
  }

  ${standaloneMedia(css`
    min-height: 0;
    padding-bottom: 15px;
  `)}
`

export const TorrentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
  gap: 24px 18px;
  align-items: start;

  @media (max-width: 700px) {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 18px 12px;
  }
`

export const HeaderToggle = styled.div`
  ${({ theme: { ui } }) => css`
    cursor: pointer;
    border-radius: 10px;
    background: transparent;
    height: 36px;
    min-width: 36px;
    padding: 0 6px;
    transition: background 0.15s;
    font-weight: 600;
    font-size: 13px;
    display: grid;
    place-items: center;
    color: ${ui.muted};

    :hover {
      background: ${ui.surface2};
      color: ${ui.text};
    }

    @media (max-width: 700px) {
      height: 32px;
      min-width: 32px;
      font-size: 12px;

      svg {
        width: 17px;
      }
    }
  `}
`

export const SidebarOverlay = styled.div`
  display: none;

  @media (max-width: 700px) {
    display: ${({ isDrawerOpen }) => (isDrawerOpen ? 'block' : 'none')};
    position: fixed;
    top: 60px;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1;
  }
`

export const StyledIconButton = styled(IconButton)`
  margin-right: 6px;

  ${standaloneMedia(css`
    display: none;
  `)}
`

export const HeaderAddButton = styled.button`
  ${({ theme: { ui } }) => css`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 14px 0 10px;
    border: none;
    border-radius: 10px;
    background: ${ui.accent};
    color: ${ui.onAccent};
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    transition: background 0.15s;

    :hover {
      background: ${ui.accentHover};
    }

    :disabled {
      opacity: 0.5;
      cursor: default;
    }

    svg {
      width: 20px;
      height: 20px;
    }

    @media (max-width: 500px) {
      padding: 0;
      width: 36px;
      justify-content: center;

      span {
        display: none;
      }
    }
  `}
`

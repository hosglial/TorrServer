import { rgba } from 'polished'
import styled, { css } from 'styled-components'

export const DialogContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 70%) minmax(0, 1fr);
  grid-template-rows: repeat(2, min-content);
  grid-template-areas:
    'main cache'
    'file-list file-list';

  @media (max-width: 1450px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: repeat(3, min-content);
    grid-template-areas:
      'main'
      'cache'
      'file-list';
  }
`
export const Poster = styled.div`
  ${({ poster, theme: { ui } }) => css`
    width: 240px;
    aspect-ratio: 2 / 3;
    border-radius: 12px;
    overflow: hidden;
    align-self: start;
    background: ${ui.surface2};
    box-shadow: 0 0 0 1px ${ui.border}, 0 18px 40px -18px rgba(0, 0, 0, 0.6);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    ${!poster &&
    css`
      display: grid;
      place-items: center;
      background: hsla(var(--placeholder-hue), 45%, 50%, 0.16);
      color: hsl(var(--placeholder-hue), 45%, ${ui.placeholderLightness});
      font-size: 96px;
      font-weight: 600;
      line-height: 1;
    `}

    @media (max-width: 840px) {
      width: 140px;
      font-size: 56px;

      ${!poster &&
      css`
        display: none;
      `}
    }
  `}
`
export const MainSection = styled.section`
  ${({ theme: { ui } }) => css`
    grid-area: main;
    padding: 32px;
    display: grid;
    grid-template-columns: min-content minmax(0, 1fr);
    gap: 32px;
    background: ${ui.bg};

    @media (max-width: 840px) {
      grid-template-columns: minmax(0, 1fr);
      gap: 20px;
    }

    @media (max-width: 800px) {
      padding: 20px 16px;
    }
  `}
`

export const CacheSection = styled.section`
  ${({ theme: { ui } }) => css`
    grid-area: cache;
    padding: 32px;
    display: grid;
    align-content: start;
    grid-template-rows: min-content 1fr min-content;
    background: ${ui.surface};
    border-left: 1px solid ${ui.border};

    @media (max-width: 1450px) {
      border-left: none;
      border-top: 1px solid ${ui.border};
    }

    @media (max-width: 800px) {
      padding: 20px 16px;
    }
  `}
`

export const TorrentFilesSection = styled.section`
  ${({ theme: { ui } }) => css`
    grid-area: file-list;
    padding: 32px;
    background: ${ui.bg};
    border-top: 1px solid ${ui.border};

    @media (max-width: 800px) {
      padding: 20px 16px;
    }
  `}
`

export const SectionSubName = styled.div`
  ${({ mb, theme: { ui } }) => css`
    ${mb && `margin-top: ${mb / 4}px`};
    ${mb && `margin-bottom: ${mb}px`};
    line-height: 1.35;
    font-size: 15px;
    color: ${ui.muted};
    word-break: break-word;

    @media (max-width: 800px) {
      ${mb && `margin-bottom: ${mb / 2}px`};
      font-size: 13px;
    }
  `}
`

export const SectionTitle = styled.div`
  ${({ mb, color, theme: { ui } }) => css`
    ${mb && `margin-bottom: ${mb}px`};
    font-size: 30px;
    font-weight: 600;
    letter-spacing: -0.4px;
    line-height: 1.15;
    word-break: break-word;
    color: ${color || ui.text};

    @media (max-width: 800px) {
      font-size: 22px;
      ${mb && `margin-bottom: ${mb / 2}px`};
    }
  `}
`

export const SectionLabel = styled.div`
  ${({ mb, theme: { ui } }) => css`
    ${mb && `margin-bottom: ${mb}px`};
    font-size: 18px;
    font-weight: 600;
    color: ${ui.text};
  `}
`

export const SectionHeader = styled.div`
  margin-bottom: 20px;
`

export const WidgetWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 10px;
  max-width: 760px;

  ${({ detailedView }) =>
    detailedView
      ? css`
          max-width: none;

          @media (max-width: 480px) {
            grid-template-columns: 1fr 1fr;
          }
        `
      : css`
          @media (max-width: 480px) {
            grid-template-columns: 1fr 1fr;
          }
        `}
`

export const WidgetFieldWrapper = styled.div`
  ${({ theme: { ui } }) => css`
    display: grid;
    grid-template-columns: 36px minmax(0, 1fr);
    grid-template-areas:
      'icon title'
      'icon value';
    column-gap: 12px;
    align-items: center;
    padding: 12px 14px;
    border-radius: 12px;
    background: ${ui.surface};
    border: 1px solid ${ui.border};

    @media (max-width: 800px) {
      padding: 10px 12px;
      column-gap: 10px;
    }
  `}
`
export const WidgetFieldTitle = styled.div`
  ${({ theme: { ui } }) => css`
    grid-area: title;
    font-size: 12px;
    color: ${ui.muted};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  `}
`

export const WidgetFieldIcon = styled.div`
  ${({ bgColor }) => css`
    grid-area: icon;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    color: ${bgColor};
    background: ${rgba(bgColor, 0.16)};

    > svg {
      width: 20px;
      height: 20px;
    }
  `}
`
export const WidgetFieldValue = styled.div`
  ${({ theme: { ui } }) => css`
    grid-area: value;
    font-size: 17px;
    font-weight: 600;
    color: ${ui.text};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-variant-numeric: tabular-nums;

    @media (max-width: 800px) {
      font-size: 15px;
    }
  `}
`

export const LoadingProgress = styled.div.attrs(({ value, fullAmount, theme: { ui } }) => {
  const percentage = Math.min(100, (value * 100) / fullAmount) || 0

  return {
    // this block is here according to styled-components recomendation about fast changable components
    style: {
      background: `linear-gradient(to right, ${rgba(ui.accent, 0.35)} 0%, ${rgba(ui.accent, 0.35)} ${percentage}%, ${
        ui.surface2
      } ${percentage}%, ${ui.surface2} 100%)`,
    },
  }
})`
  ${({ label, theme: { ui } }) => css`
    padding: 10px 16px;
    border-radius: 10px;
    color: ${ui.text};

    :before {
      content: '${label}';
      display: grid;
      place-items: center;
      font-size: 15px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  `}
`

export const Divider = styled.div`
  height: 1px;
  background-color: ${({ theme: { ui } }) => ui.border};
  margin: 24px 0;
`

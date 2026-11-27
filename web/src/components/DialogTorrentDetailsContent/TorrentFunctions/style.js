import styled, { css } from 'styled-components'

export const ContinueBlock = styled.div`
  margin: 4px 0 24px;
`

export const ContinueButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

export const ContinueButton = styled.button`
  ${({ primary, theme: { ui } }) => css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 46px;
    padding: 0 18px 0 14px;
    border-radius: 999px;
    border: none;
    text-decoration: none;
    cursor: pointer;
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    white-space: nowrap;
    transition: background 0.15s;
    background: ${primary ? ui.accent : ui.surface2};
    color: ${primary ? ui.onAccent : ui.text};

    svg {
      width: 22px;
      height: 22px;
      flex: none;
    }

    .episode {
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      padding: 2px 8px;
      border-radius: 6px;
      font-size: 13px;
      background: ${primary ? 'rgba(0, 0, 0, 0.12)' : ui.bg};
    }

    :hover {
      background: ${primary ? ui.accentHover : ui.border};
    }

    :focus-visible {
      outline: 2px solid ${ui.accent};
      outline-offset: 2px;
    }

    @media (max-width: 480px) {
      ${primary &&
      css`
        flex: 1 1 100%;
        justify-content: center;
      `}
    }
  `}
`

export const ContinueNote = styled.div`
  ${({ theme: { ui } }) => css`
    margin-top: 12px;
    font-size: 13px;
    line-height: 1.4;
    color: ${ui.muted};

    strong {
      color: ${ui.text};
      font-weight: 600;
    }
  `}
`

export const SecondaryActions = styled.div`
  ${({ theme: { ui } }) => css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 24px;

    .MuiButton-outlined {
      border-color: ${ui.border};
      color: ${ui.text};
      border-radius: 999px;
      padding: 5px 14px;
      font-size: 13px;

      :hover {
        background: ${ui.surface2};
        border-color: ${ui.border};
      }
    }

    .MuiButton-startIcon svg {
      color: ${ui.muted};
      font-size: 18px;
    }
  `}
`

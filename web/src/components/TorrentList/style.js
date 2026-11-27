import styled, { css } from 'styled-components'

export const ListToolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  margin-bottom: 22px;

  @media (max-width: 700px) {
    margin-bottom: 16px;
  }
`

export const SearchField = styled.label`
  ${({ theme: { ui } }) => css`
    flex: 0 1 360px;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 8px;
    height: 38px;
    padding: 0 12px;
    border-radius: 10px;
    background: ${ui.surface};
    border: 1px solid ${ui.border};
    color: ${ui.muted};
    transition: border-color 0.15s;

    :focus-within {
      border-color: ${ui.accent};
    }

    svg {
      width: 20px;
      height: 20px;
      flex: none;
    }

    input {
      flex: 1;
      min-width: 0;
      height: 100%;
      border: none;
      outline: none;
      background: transparent;
      color: ${ui.text};
      font: inherit;
      font-size: 14px;

      ::placeholder {
        color: ${ui.muted};
      }
    }

    @media (max-width: 700px) {
      flex-basis: 100%;
    }
  `}
`

export const CategoryChips = styled.div`
  display: flex;
  gap: 6px;
  overflow-x: auto;
  scrollbar-width: none;
  max-width: 100%;

  ::-webkit-scrollbar {
    display: none;
  }
`

export const CategoryChip = styled.button`
  ${({ active, theme: { ui } }) => css`
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 12px;
    border-radius: 999px;
    border: 1px solid ${active ? 'transparent' : ui.border};
    background: ${active ? ui.text : 'transparent'};
    color: ${active ? ui.bg : ui.muted};
    font: inherit;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s, color 0.15s;

    :hover {
      color: ${active ? ui.bg : ui.text};
      background: ${active ? ui.text : ui.surface2};
    }

    .count {
      font-size: 12px;
      opacity: 0.6;
    }
  `}
`

export default styled.div`
  ${({
    isButton,
    theme: {
      addDialog: { notificationSuccessBGColor, languageSwitchBGColor },
    },
  }) => css`
    display: grid;
    place-items: center;
    padding: 20px 40px;
    border-radius: 5px;

    ${isButton &&
    css`
      background: ${notificationSuccessBGColor};
      transition: 0.2s;
      cursor: pointer;

      :hover {
        background: ${languageSwitchBGColor};
      }
    `}

    lord-icon {
      width: 200px;
      height: 200px;
    }

    .icon-label {
      font-size: 20px;
    }
  `}
`

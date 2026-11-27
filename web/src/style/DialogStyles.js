import styled, { css } from 'styled-components'

export const Header = styled.div`
  ${({ theme: { ui } }) => css`
    background: ${ui.surface};
    color: ${ui.text};
    font-size: 18px;
    font-weight: 600;
    border-bottom: 1px solid ${ui.border};
    padding: 15px 24px;
    position: relative;
  `}
`

export const ButtonWrapper = styled.div`
  padding: 20px;
  display: flex;
  justify-content: flex-end;

  > :not(:last-child) {
    margin-right: 10px;
  }
`

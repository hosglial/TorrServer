import styled, { css } from 'styled-components'

export const DetailedViewWidgetSection = styled.section`
  ${({ theme: { ui } }) => css`
    padding: 32px;
    background: ${ui.bg};

    @media (max-width: 800px) {
      padding: 20px;
    }
  `}
`

export const DetailedViewCacheSection = styled.section`
  ${({ theme: { ui } }) => css`
    padding: 32px;
    border-top: 1px solid ${ui.border};
    background: ${ui.surface};
    flex: 1;

    @media (max-width: 800px) {
      padding: 20px;
    }
  `}
`

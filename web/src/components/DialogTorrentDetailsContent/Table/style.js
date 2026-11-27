import styled, { css } from 'styled-components'

const viewedIndicator = css`
  ${({ theme: { ui } }) => css`
    :before {
      content: '';
      width: 8px;
      height: 8px;
      background: ${ui.accent};
      border-radius: 50%;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  `}
`
export const TableStyle = styled.table`
  ${({ theme: { ui } }) => css`
    border-collapse: separate;
    border-spacing: 0;
    margin: 8px 0 0;
    font-size: 14px;
    width: 100%;
    border: 1px solid ${ui.border};
    border-radius: 12px;
    overflow: hidden;
    color: ${ui.text};
    background: ${ui.surface};

    thead tr {
      text-align: left;
      color: ${ui.muted};
      font-size: 12px;
    }

    th {
      font-weight: 500;
      background: ${ui.surface2};
    }

    th,
    td {
      padding: 10px 14px;
    }

    tbody tr {
      td {
        border-top: 1px solid ${ui.border};
      }

      :hover {
        background: ${ui.surface2};
      }

      &.viewed-file-row {
        color: ${ui.muted};
      }
    }

    td {
      &.viewed-file-indicator {
        position: relative;
        width: 56px;

        ${viewedIndicator}
      }
    }

    .button-cell {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: max-content;
      justify-content: start;
      align-items: center;
      gap: 8px;
      white-space: nowrap;
    }

    @media (max-width: 970px) {
      display: none;
    }
  `}
`

export const ShortTableWrapper = styled.div`
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(2, 1fr);
  display: none;

  @media (max-width: 970px) {
    display: grid;
  }

  @media (max-width: 820px) {
    gap: 15px;
    grid-template-columns: 1fr;
  }
`

export const ShortTable = styled.div`
  ${({ isViewed, theme: { ui } }) => css`
    width: 100%;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid ${ui.border};
    background: ${ui.surface};
    color: ${isViewed ? ui.muted : ui.text};

    .short-table {
      &-name {
        padding: 12px 14px 6px;
        font-size: 14px;
        font-weight: 600;
        word-break: break-word;
      }
      &-data {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 16px;
        padding: 0 14px 10px;
      }
      &-field {
        display: flex;
        gap: 6px;
        align-items: baseline;
        font-size: 13px;

        &-name {
          color: ${ui.muted};
          font-size: 12px;
        }

        &-value {
          position: relative;
          min-width: 10px;
        }
      }

      &-viewed-indicator {
        position: relative;
        width: 10px;
        height: 14px;
        ${isViewed && viewedIndicator}
      }

      &-buttons {
        padding: 10px 14px 14px;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
        align-items: center;
        gap: 8px;
        border-top: 1px solid ${ui.border};
      }
    }
  `}
`

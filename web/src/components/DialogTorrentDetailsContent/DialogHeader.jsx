import { IconButton } from '@material-ui/core'
import CloseIcon from '@material-ui/icons/Close'
import { ArrowBack } from '@material-ui/icons'
import styled, { css } from 'styled-components'

const HeaderBar = styled.div`
  ${({ theme: { ui } }) => css`
    position: relative;
    display: flex;
    align-items: center;
    gap: 4px;
    min-height: 56px;
    padding: 0 12px 0 20px;
    background: ${ui.surface};
    color: ${ui.text};
    border-bottom: 1px solid ${ui.border};

    .header-title {
      flex: 1;
      font-size: 16px;
      font-weight: 600;
    }

    .MuiIconButton-root {
      color: ${ui.muted};

      :hover {
        color: ${ui.text};
      }
    }
  `}
`

export default function DialogHeader({ title, onClose, onBack }) {
  return (
    <HeaderBar>
      {onBack && (
        <IconButton edge='start' onClick={onBack} aria-label='back'>
          <ArrowBack />
        </IconButton>
      )}

      <div className='header-title'>{title}</div>

      <IconButton autoFocus onClick={onClose} aria-label='close'>
        <CloseIcon />
      </IconButton>
    </HeaderBar>
  )
}

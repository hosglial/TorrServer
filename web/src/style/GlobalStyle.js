import { createGlobalStyle } from 'styled-components'

import { fontStack } from './materialUISetup'

export default createGlobalStyle`
  *,
  *::before,
  *::after {  
    margin: 0;
    padding: 0;
    box-sizing: inherit;
  }

  body {  
    font-family: ${fontStack};
    box-sizing: border-box;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    letter-spacing: -0.1px;
    -webkit-tap-highlight-color: transparent;
  }

  button {
    font-family: ${fontStack};
    letter-spacing: -0.1px;
  }
`

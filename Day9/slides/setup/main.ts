import { defineAppSetup } from '@slidev/types'

const CSS = `
  /* ---- 見出し（M PLUS 1p） ---- */
  .slidev-layout h1, .slidev-layout h2, .slidev-layout h3 {
    font-family: 'M PLUS 1p', 'Meiryo', 'メイリオ', sans-serif !important;
    color: #1A1A2E !important;
  }
  /* ---- 本文（BIZ UDPGothic） ---- */
  .slidev-layout p, .slidev-layout li, .slidev-layout td,
  .slidev-layout div, .slidev-layout span {
    font-family: 'BIZ UDPGothic', 'Meiryo', 'メイリオ', sans-serif !important;
    color: #1A1A2E !important;
  }
  /* ---- 全レイアウトの p（seriph が薄い色を当てる場合の上書き） ---- */
  .slidev-layout p {
    color: #1A1A2E !important;
    opacity: 1 !important;
  }
  /* ---- 強調（緑） ---- */
  .slidev-layout strong, .slidev-layout b {
    color: #2F8F5B !important;
    font-weight: 700 !important;
  }
  /* ---- インラインコード ---- */
  .slidev-layout :not(pre) > code,
  .slidev-layout .checklist code {
    font-family: 'JetBrains Mono', monospace !important;
    color: #2F8F5B !important;
    background: #E2F0E8 !important;
  }
  /* ---- nav-label（JetBrains Mono・緑） ---- */
  .slidev-layout .nav-label,
  .slidev-layout .nav-label * {
    font-family: 'JetBrains Mono', monospace !important;
    color: #2F8F5B !important;
  }
  /* ---- cover-day-label（白文字） ---- */
  .slidev-layout .cover-day-label {
    color: #ffffff !important;
  }
  /* ---- 警告ボックス strong ---- */
  .slidev-layout .warn-box strong {
    color: #C2410C !important;
  }
  /* ---- テーブルヘッダー（白文字） ---- */
  .slidev-layout th {
    color: #ffffff !important;
  }
  /* ---- 背景 ---- */
  .slidev-layout {
    background: #FBFAF7 !important;
  }
`

function applyStyle() {
  const id = 'ud-color-fix'
  const existing = document.getElementById(id)
  if (existing) {
    document.head.appendChild(existing)
    return
  }
  const el = document.createElement('style')
  el.id = id
  el.textContent = CSS
  document.head.appendChild(el)
}

export default defineAppSetup(({ router }) => {
  if (typeof document === 'undefined') return

  requestAnimationFrame(applyStyle)
  router?.afterEach(() => requestAnimationFrame(applyStyle))
})

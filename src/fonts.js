import { Platform, StyleSheet, Text, TextInput } from 'react-native';

const FONT_STACK =
  '"Noto Sans Tamil", "SF Pro Text", "SF Pro Display", "San Francisco", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

function install(Component) {
  const render = Component.render;
  if (typeof render !== 'function' || Component.__baiFont) return;
  Component.__baiFont = true;
  Component.render = function renderWithAppFont(props, ref) {
    const flat = StyleSheet.flatten(props?.style);
    if (flat?.fontFamily) return render.call(this, props, ref);
    return render.call(this, { ...props, dataSet: { ...props?.dataSet, baiFont: 'app' } }, ref);
  };
}

export function installFonts() {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  if (!document.getElementById('bai-fonts')) {
    const style = document.createElement('style');
    style.id = 'bai-fonts';
    style.textContent = `
      @font-face {
        font-family: "Noto Sans Tamil";
        font-style: normal;
        font-weight: 100 900;
        font-display: swap;
        src: url("/fonts/NotoSansTamil.woff2") format("woff2");
        unicode-range: U+0964-0965, U+0B82-0BFA, U+200C-200D, U+20B9, U+25CC;
      }
      [data-bai-font="app"] {
        font-family: ${FONT_STACK} !important;
      }
      #root {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
    `;
    document.head.appendChild(style);
  }
  install(Text);
  install(TextInput);
}

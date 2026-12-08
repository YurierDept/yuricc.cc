import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "YuriCC - Support every passion.",
  sitemap: {
    hostname: 'https://yuricc.cc'
  },
  themeConfig:{
  footer: {
    message: 'Build with VitePress and Maintained by Yurier Dev',
    copyright: 'Copyright © 百合研社团 / Yurier Department'
  },
  darkModeSwitchLabel: "浅色 / 深色",
  lightModeSwitchTitle: "切换到浅色模式",
  darkModeSwitchTitle: "切换到深色模式",
  returnToTopLabel: "返回顶部",
  }
})

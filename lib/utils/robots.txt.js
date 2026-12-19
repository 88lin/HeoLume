import BLOG from '@/blog.config'
import fs from 'fs'

export function generateRobotsTxt(props) {
  const { siteInfo, NOTION_CONFIG } = props || {}
  const LINK = String(
    NOTION_CONFIG?.LINK || siteInfo?.link || BLOG.LINK || ''
  ).replace(/\/+$/, '')
  const content = `User-agent: *
Allow: /
Disallow: /*?theme=*
Disallow: /api/
Disallow: /search
Disallow: /search/

User-agent: GPTBot
User-agent: ChatGPT-User
User-agent: PerplexityBot
User-agent: ClaudeBot
User-agent: anthropic-ai
User-agent: Google-Extended
User-agent: Bingbot
Allow: /
Disallow: /*?theme=*
Disallow: /api/
Disallow: /search
Disallow: /search/

Host: ${LINK}

Sitemap: ${LINK}/sitemap.xml
`
  try {
    fs.mkdirSync('./public', { recursive: true })
    fs.writeFileSync('./public/robots.txt', content)
  } catch (error) {
    // 在vercel运行环境是只读的，这里会报错；
    // 但在vercel编译阶段、或VPS等其他平台这行代码会成功执行
  }
}

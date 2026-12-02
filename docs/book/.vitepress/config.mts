import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

const orto = JSON.parse(
  readFileSync(new URL('./orto.tmLanguage.json', import.meta.url), 'utf-8')
)

export default withMermaid(
  defineConfig({
    lang: 'ru-RU',
    title: 'orto',
    description: 'Книга о языке orto: C с управляемыми типами, аренами и async на io_uring',
    cleanUrls: true,
    lastUpdated: false,

    markdown: {
      languages: [orto],
      lineNumbers: false,
      theme: { light: 'github-light', dark: 'github-dark' },
    },

    mermaid: { theme: 'neutral' },
    mermaidPlugin: { class: 'mermaid' },

    themeConfig: {
      nav: [
        { text: 'Книга', link: '/guide/00-introduction' },
        { text: 'Вопросы к языку', link: '/questions' },
      ],
      sidebar: [
        {
          text: 'Основы',
          items: [
            { text: '0. Что это за язык', link: '/guide/00-introduction' },
            { text: '1. Переменные и типы', link: '/guide/01-variables' },
            { text: '2. Функции и управление', link: '/guide/02-control' },
            { text: '3. Структуры, enum, match', link: '/guide/03-data' },
          ],
        },
        {
          text: 'Память и ресурсы',
          items: [
            { text: '4. Память: Handle и арены', link: '/guide/04-memory' },
            { text: '5. Управляемые типы', link: '/guide/05-managed' },
            { text: '6. Ошибки', link: '/guide/06-errors' },
          ],
        },
        {
          text: 'Программы',
          items: [
            { text: '7. Модули', link: '/guide/07-modules' },
            { text: '8. Конкурентность', link: '/guide/08-concurrency' },
          ],
        },
        {
          text: 'Дизайн',
          items: [{ text: 'Открытые вопросы', link: '/questions' }],
        },
      ],
      outline: { level: [2, 3], label: 'На странице' },
      docFooter: { prev: 'Назад', next: 'Дальше' },
      darkModeSwitchLabel: 'Тема',
      sidebarMenuLabel: 'Меню',
      returnToTopLabel: 'Наверх',
      search: { provider: 'local' },
    },
  })
)

import type { Direction, Resume } from '../types/portfolio.ts';

export const directions = {
  'ai-automation': 'AI Automation & Integration',
  qa: 'QA Engineering',
  'python-backend': 'Python Backend Development',
} satisfies Record<Direction, string>;

export const directionDetails = {
  'ai-automation': {
    title: directions['ai-automation'],
    topics: [
      'Автоматизация бизнес-процессов',
      'Интеграция языковых моделей',
      'Извлечение и валидация данных',
    ],
  },
  qa: {
    title: directions.qa,
    topics: ['Функциональное тестирование', 'Проверка REST API', 'Регрессионные проверки'],
  },
  'python-backend': {
    title: directions['python-backend'],
    topics: ['Python и FastAPI', 'REST API и базы данных', 'Проектирование серверных приложений'],
  },
} satisfies Record<Direction, { title: string; topics: readonly string[] }>;

export const skills = {
  'ai-automation': {
    foundations: ['Языковые модели', 'Промпты', 'Структурированные данные'],
    applied: ['Ollama', 'Qwen3.5', 'Валидация ответов'],
  },
  qa: {
    foundations: ['Функциональное тестирование', 'Тестовые сценарии', 'Проверка REST API'],
    applied: ['Pytest', 'Браузерные сценарии', 'Регрессионные проверки'],
  },
  'python-backend': {
    foundations: ['Python', 'SQL', 'HTTP'],
    applied: ['FastAPI', 'SQLAlchemy', 'SQLite', 'PostgreSQL', 'Docker', 'Git'],
  },
} satisfies Record<Direction, { foundations: readonly string[]; applied: readonly string[] }>;

export const resumes: readonly Resume[] = [
  { direction: 'ai-automation', filename: 'Antonov_AI_Automation.pdf' },
  { direction: 'qa', filename: 'Antonov_QA.pdf' },
  { direction: 'python-backend', filename: 'Antonov_Python_Backend.pdf' },
];

export const resumeTitles = {
  'ai-automation': 'AI Automation & Integration',
  qa: 'QA Engineer',
  'python-backend': 'Python Backend Developer',
} satisfies Record<Direction, string>;

export const profile = {
  name: 'Савелий Антонов',
  about: [
    'Учусь в Наро-Фоминском техникуме по специальности «Информационные системы и программирование».',
    'На двух хакатонах был капитаном команды. Мы создали платформу подбора специалистов FSP Platform и игру Finny для детей.',
    'Анализирую требования, проектирую решения и проверяю качество реализации. Для разработки и подготовки автотестов использую ChatGPT и Codex.',
  ],
  education: {
    institution: 'Наро-Фоминский техникум',
    course: 'Информационные системы и программирование',
    expectedGraduation: 2028,
  },
  certificate: {
    provider: 'Stepik / BEEGEEK',
    label: '«Поколение Python»: курс для начинающих',
    result: '100%, с отличием',
    href: 'https://stepik.org/cert/3304598',
  },
  contacts: [
    { label: 'GitHub', href: 'https://github.com/ssavantonoff' },
    { label: 'Telegram', href: 'https://t.me/svelxex' },
    { label: 'Email', href: 'mailto:ssavantonoff@gmail.com' },
  ],
};

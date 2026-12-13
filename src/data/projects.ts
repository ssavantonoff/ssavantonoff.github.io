import type { ImageAsset, Project } from '../types/portfolio.ts';

const github = 'https://github.com/ssavantonoff';

function screenshots(slug: string, files: Readonly<Record<string, string>>): ImageAsset[] {
  return Object.entries(files).map(([file, alt]) => ({
    src: `/projects/${slug}/${file}`,
    alt,
  }));
}

export const projects: readonly Project[] = [
  {
    slug: 'intake-ai',
    title: 'Intake AI',
    status: 'Локальный MVP',
    problem:
      'Клиент описывает поломку своими словами. Чтобы принять устройство в ремонт, сотруднику нужны модель, симптомы и контакты.',
    solution:
      'Чат уточняет недостающие данные и собирает черновик. Клиент проверяет поля перед отправкой. Если модель недоступна, можно заполнить форму вручную.',
    flow: ['Чат', 'FastAPI + Ollama', 'Проверка полей', 'Подтверждение', 'SQLite'],
    contribution: {
      description:
        'Спроектировал сценарий приёма заявки и проверял извлечение данных из диалога. Код и автотесты подготовлены с помощью Codex.',
    },
    summary:
      'Помощник сервисного центра превращает описание поломки в заявку на ремонт. Языковая модель работает локально.',
    directions: ['ai-automation', 'qa', 'python-backend'],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Ollama', 'Jinja2', 'Pytest'],
    features: [
      'Распознаёт устройство, симптомы и номер телефона в сообщениях клиента.',
      'Позволяет сотруднику искать заявки, фильтровать их и менять статус.',
    ],
    architecture:
      'FastAPI обслуживает страницы и API. Ollama предлагает значения полей, сервисы проверяют их по репликам клиента, а репозитории сохраняют подтверждённую заявку в SQLite.',
    testing: [
      '6 декабря 2026 года на коммите 7a51f41 обычный запуск pytest дал 320 пройденных тестов и 2 пропуска. С реальной Ollama 0.32.5 прошли 322 теста.',
      '5 декабря 2026 года в эксперименте с Qwen3.5 через Ollama успешно завершились 120 HTTP-запросов: 30 сценариев в четырёх конфигурациях. Ответ сервера сам по себе не подтверждает точность извлечения.',
      'В репозитории есть набор из 17 браузерных регрессионных сценариев.',
    ],
    limitations: [
      'Модель может ошибиться при заполнении полей. Итоговые данные проверяет клиент.',
      'Восстановление ожидающей реплики и согласованность вкладок описаны как будущие задачи.',
    ],
    repository: { label: 'Репозиторий Intake AI', href: `${github}/intake-ai` },
    sources: [
      { label: 'README', href: `${github}/intake-ai#readme` },
      { label: 'Архитектура', href: `${github}/intake-ai/blob/main/ARCHITECTURE.md` },
      {
        label: 'Итоговый отчёт о тестировании',
        href: `${github}/intake-ai/blob/17dea780733b4af7c5471dcabd6a169c84cffaad/FINAL_VALIDATION.md`,
      },
      {
        label: 'Описание и результаты эксперимента с Qwen3.5',
        href: `${github}/intake-ai/blob/17dea780733b4af7c5471dcabd6a169c84cffaad/experiments/README.md`,
      },
    ],
    screenshots: screenshots('intake-ai', {
      'client-start.jpg': 'Начальный экран клиентского чата',
      'client-dialog.jpg': 'Диалог с помощником',
      'client-review.jpg': 'Проверка черновика заявки',
      'staff-dashboard.jpg': 'Список заявок в панели сотрудника',
      'staff-ticket.jpg': 'Карточка заявки',
      'client-mobile.jpg': 'Редактирование заявки на телефоне',
    }),
    slides: [],
  },
  {
    slug: 'fsp-platform',
    title: 'FSP Platform',
    status: 'Командный MVP · хакатон',
    problem:
      'По списку технологий в резюме сложно понять уровень кандидата и объяснить, почему он подходит под требования.',
    solution:
      'Кандидат проходит проверку навыков. Работодатель видит рейтинг с объяснением и может пригласить подходящих специалистов.',
    flow: ['Next.js', 'Прокси API', 'FastAPI', 'PostgreSQL'],
    summary:
      'Платформа подбора ИТ-специалистов показывает, какие навыки кандидата совпадают с требованиями компании.',
    directions: ['qa', 'python-backend'],
    stack: ['Next.js', 'React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    features: [
      'Профили кандидатов и работодателей, создание и редактирование требований к вакансии.',
      'Подбор по требованиям работодателя, приглашения и открытие контактов после принятия.',
    ],
    architecture:
      'Next.js обслуживает интерфейс и проксирует запросы к FastAPI. Сервер организован как модульный монолит, данные хранятся в PostgreSQL.',
    contribution: {
      description:
        'Капитан команды. Отвечал за продукт и требования, участвовал в архитектурных решениях, контролировал разработку, проводил ревью и занимался интеграцией.',
      source: { label: 'Раздел «Команда» в README', href: `${github}/fsp-platform#команда` },
    },
    testing: [
      '22 ноября 2026 года в командном прогоне GitHub Actions на коммите 7d8d6b6 прошли 1 257 тестов, из них 1 073 на сервере и 184 в интерфейсе.',
      'Команда развернула платформу на VPS с HTTPS и проверила сквозные сценарии.',
    ],
    limitations: [
      'Демонстрационное окружение отключено. Реестр ФСП имитируется тестовым адаптером.',
      'Банк из 120 вопросов подготовлен только для Backend. В сборке на скриншотах он недоступен.',
    ],
    repository: { label: 'Репозиторий FSP Platform', href: `${github}/fsp-platform` },
    sources: [
      { label: 'Документация проекта', href: `${github}/fsp-platform#readme` },
      { label: 'Прогон GitHub Actions', href: `${github}/fsp-platform/actions/runs/45042948030` },
    ],
    galleryNote:
      'Часть экранов показана фрагментами. На последнем снимке банк вопросов недоступен. Имена и инициалы скрыты.',
    screenshots: screenshots('fsp-platform', {
      'home.webp': 'Главная страница',
      'employer.webp': 'Профиль работодателя',
      'needs.webp': 'Потребности компании',
      'matching.webp': 'Подбор кандидатов',
      'ranking.webp': 'Рейтинг и соответствие требованиям',
      'create.webp': 'Создание потребности',
      'candidate.webp': 'Профиль кандидата',
      'edit.webp': 'Редактирование профиля',
      'assessment.webp': 'Подтверждение квалификации',
    }),
    slides: [],
  },
  {
    slug: 'finny',
    title: 'Finny',
    status: 'Android · релиз 1.0.0',
    problem:
      'Как показать детям 7–11 лет, что сегодняшняя покупка влияет на возможность накопить на цель?',
    solution:
      'Ребёнок заботится о питомце и распределяет монеты между покупками и сбережениями. За пять игровых дней он видит последствия своих решений.',
    flow: ['Flutter', 'Riverpod', 'Правила игры', 'SQLite + JSON'],
    contribution: {
      description:
        'Как капитан CodexTeam отвечал за продукт и пользовательские сценарии. Участвовал в проектировании архитектуры, интеграции и выпуске Android-приложения.',
    },
    summary:
      'Игра для Android, в которой дети 7–11 лет учатся планировать бюджет и копить на цель.',
    directions: ['qa'],
    stack: ['Flutter', 'Dart', 'Riverpod', 'SQLite', 'JSON'],
    features: [
      'Пять игровых дней, шесть образовательных заданий и свободный режим.',
      'Работа офлайн с сохранением прогресса на устройстве.',
    ],
    architecture:
      'Интерфейс использует контроллеры Riverpod. Игровые правила находятся в сервисах, репозитории работают с SQLite и контентом JSON.',
    testing: [
      'По отчёту команды прошли все 714 Flutter-тестов.',
      'В описании релиза команда сообщает о проверке подписанного APK на физических Android-устройствах.',
    ],
    limitations: [
      'Данные хранятся локально. Полноценная проверка TalkBack и крупного шрифта отмечена как отдельная задача.',
    ],
    repository: { label: 'Репозиторий Finny', href: `${github}/finny` },
    release: { label: 'Релиз v1.0.0 · Android APK', href: `${github}/finny/releases/tag/v1.0.0` },
    sources: [
      { label: 'Архитектура', href: `${github}/finny/blob/main/docs/ARCHITECTURE.md` },
      {
        label: 'Матрица требований',
        href: `${github}/finny/blob/main/docs/REQUIREMENTS_MATRIX.md`,
      },
    ],
    screenshots: [],
    slides: screenshots('finny', {
      'cover.webp': 'Finny — финансовая грамотность через заботу о питомце',
      'team.webp': 'Команда и распределение ролей',
      'concept.webp': 'Как ребёнок учится планировать расходы',
      'campaign.webp': 'Пять дней от первой покупки до самостоятельного бюджета',
      'ux.webp': 'Мини-игра, прогресс и итоги',
      'architecture.webp': 'Как приложение работает без интернета',
      'quality.webp': 'Тестирование и проверка Android-сборки',
      'next.webp': 'Планы команды и репозиторий проекта',
    }),
  },
  {
    slug: 'code-empire',
    title: 'Code Empire',
    contribution: {
      description:
        'Подготовил описание прототипа и пять демонстрационных снимков на тестовых сохранениях. Они показывают путь от первых заказов до управления рынками.',
      source: {
        label: 'Изменения от 7 декабря 2026 года',
        href: `${github}/-code-empire/commit/3fc1ea3f76dc8950a4b24881ecce38f962754b69`,
      },
    },
    status: 'Игровой прототип · idle-tycoon',
    problem:
      'Как сохранить интерес к развитию компании, когда игрок переходит от работы в одиночку к управлению командой?',
    solution:
      'Каждая глава меняет масштаб решений. Сначала игрок выбирает заказы, затем нанимает сотрудников, развивает продукты и выходит на новые рынки.',
    flow: ['Phaser + DOM', 'GameState', 'Web Locks', 'localStorage'],
    summary:
      'Браузерный симулятор управления ИТ-компанией. Игрок распределяет время, деньги и работу команды.',
    directions: ['qa'],
    stack: ['JavaScript', 'Phaser', 'Vite', 'localStorage', 'Web Locks', 'node:test'],
    features: [
      'Пять глав с контрактами, наймом, развитием продуктов и рыночными кампаниями.',
      'Локальные сохранения с ограничением записи одной вкладкой.',
    ],
    architecture:
      'Phaser рисует сцену, панели работают через DOM. Правила и состояние сосредоточены в GameState, сохранения используют localStorage.',
    testing: [
      'На Node.js 26.5.1 и npm 11.17.0 проверена чистая установка. В репозитории есть автотесты экономики, доступности действий, сохранений и восстановления прогресса.',
    ],
    limitations: [
      'Офлайн-доход отсутствует. Часть незавершённых действий теряется после обновления страницы.',
      'Баланс и полное прохождение поздних глав требуют отдельной проверки.',
    ],
    repository: { label: 'Репозиторий Code Empire', href: `${github}/-code-empire` },
    sources: [
      { label: 'README', href: `${github}/-code-empire#readme` },
      {
        label: 'Устройство сохранений',
        href: `${github}/-code-empire/blob/main/docs/game-save.md`,
      },
      { label: 'Тесты в репозитории', href: `${github}/-code-empire/tree/main/test` },
    ],
    screenshots: screenshots('code-empire', {
      '01-freelancer.jpg': 'Заказы фрилансера',
      '02-studio.jpg': 'Команда студии',
      '03-startup.jpg': 'Развитие продукта CodeFlow',
      '04-company.jpg': 'Финансы ИТ-компании',
      'corporation.jpg': 'Североамериканский рынок',
    }),
    slides: [],
  },
];

export const featuredProjects = [
  {
    slug: 'intake-ai',
    variant: 'flagship',
    cover: {
      src: '/projects/intake-ai/staff-dashboard.jpg',
      alt: 'Панель сотрудника Intake AI со списком демонстрационных заявок',
      width: 1280,
      height: 948,
    },
    metrics: [
      { value: '120', label: 'запросов к Qwen3.5 в четырёх конфигурациях' },
      { value: '322', label: 'теста прошли с реальной Ollama' },
      { value: '17', label: 'сценариев в браузерном стенде' },
    ],
  },
  {
    slug: 'fsp-platform',
    variant: 'assessment',
    cover: {
      src: '/projects/fsp-platform/ranking.webp',
      alt: 'Сравнение рейтинга и соответствия кандидата требованиям',
      width: 1920,
      height: 1087,
    },
    metrics: [
      { value: '120', label: 'вопросов для Backend' },
      { value: '1 257', label: 'тестов прошли в CI' },
    ],
  },
  {
    slug: 'finny',
    variant: 'offline',
    cover: {
      src: '/projects/finny/cover.webp',
      alt: 'Питомец Finny и игровые экраны приложения',
      width: 1672,
      height: 941,
    },
    metrics: [
      { value: '714', label: 'Flutter-тестов по отчёту команды' },
      { value: 'Офлайн', label: 'прогресс хранится на устройстве' },
      { value: 'APK', label: 'опубликован Android-релиз' },
    ],
  },
  {
    slug: 'code-empire',
    variant: 'game',
    cover: {
      src: '/projects/code-empire/corporation.jpg',
      alt: 'Карта рынков в пятой главе Code Empire',
      width: 1280,
      height: 720,
    },
  },
] satisfies readonly {
  slug: string;
  variant: 'flagship' | 'assessment' | 'offline' | 'game';
  cover: ImageAsset & { width: number; height: number };
  metrics?: readonly { value: string; label: string }[];
}[];

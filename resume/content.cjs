// Each pair contains the Russian and English copy of the same fact.
const profiles = {
  lead: {
    title: 'Tech Lead (PHP / Symfony)',
    intro: [
      '15 лет в разработке на PHP. Руковожу командой из 3–5 разработчиков в travel-tech. Отвечаю за архитектуру маркетплейса аренды автомобилей, качество кода и выпуск релизов. Ранее проектировал платёжные системы и запустил собственный SaaS.',
      'I lead a team of 3–5 developers building a car rental marketplace. I own backend architecture, code quality and releases. My 15 years in PHP development include designing payment systems and launching a SaaS business.'
    ],
    focus: [
      'Управление командой, проектирование архитектуры, постановка задач, code review, CI/CD, разбор инцидентов и мониторинг после релиза.',
      'Team leadership, system design, task planning, code review, CI/CD, incident analysis and production monitoring.'
    ],
    highlights: ['release', 'static', 'queue', 'agents']
  },
  senior: {
    title: 'Senior PHP Developer (Symfony)',
    intro: [
      'Backend-разработчик с 15 годами опыта на PHP в финтехе и travel-tech. Проектирую REST API, оптимизирую SQL-запросы и интегрирую платёжные системы. В DVUE снизил медианное время ответа API на 30% за счёт оптимизации индексов MySQL.',
      'Backend engineer with 15 years of PHP experience in fintech and travel tech. I design REST APIs, tune SQL queries and integrate payment systems. I cut median API response time by 30% at DVUE by tuning MySQL indexes.'
    ],
    focus: [
      'Проектирование баз данных, SQL, EXPLAIN, индексы, шардирование, очереди сообщений, тестирование и code review.',
      'Database design, SQL, EXPLAIN, indexing, sharding, message queues, automated testing and code review.'
    ],
    highlights: ['queue', 'redis', 'ledger', 'static']
  }
};

const highlights = {
  release: [
    'Построил процесс CI/CD в GitLab. Автоматизировал тесты и выкладку на стенд и в продакшен, добавил smoke-тесты и мониторинг ошибок через Sentry и Grafana.',
    'Built a GitLab CI/CD pipeline for automated tests, staging and production deployments. Added smoke tests and monitored errors with Sentry and Grafana.'
  ],
  static: [
    'Внедрил PHPStan в CI для PHP-монолита. С июля по ноябрь 2026 года команда сократила число известных проблем с 1 471 до 535 при том же уровне анализа.',
    'Integrated PHPStan into CI for a PHP monolith. From July to November 2026, the team reduced baseline issues from 1,471 to 535 at the same analysis level.'
  ],
  queue: [
    'По плану EXPLAIN подобрал составной индекс MySQL. При 1,47 млн задач в очереди время выборки приоритетного задания сократилось с 1,5–2,2 с до 17–28 мс.',
    'Used EXPLAIN to design a composite MySQL index. With 1.47 million queued jobs, high-priority lookup time fell from 1.5–2.2 seconds to 17–28 ms.'
  ],
  agents: [
    'Организовал проверку 1 216 задач с помощью восьми AI-агентов. Команда сверила выводы с кодом и историей GitLab и закрыла 90 задач с обоснованием по каждой.',
    'Organized a review of 1,216 tickets with eight AI agents. We verified findings against GitLab history and source code and documented the reasons for closing 90 tickets.'
  ],
  redis: [
    'Заменил сериализованный список ключей на множество Redis. При промахе кэша приложение стало добавлять один элемент вместо перезаписи 1,47 МБ данных.',
    'Replaced a serialized key list with a Redis set. On each cache miss the application now adds a single entry instead of rewriting 1.47 MB.'
  ],
  ledger: [
    'Спроектировал журнал платежей с двойной записью. Реализовал расчёт долей в минимальных единицах валюты и сверку с финансовой отчётностью.',
    'Designed a double-entry payment ledger, computed payment splits in integer minor currency units and reconciled the ledger against finance reports.'
  ]
};

const jobs = [
  {
    role: ['Tech Lead','Tech Lead'],
    company: ['Международный travel-tech холдинг (NDA)','International travel tech group (NDA)'],
    dates: ['Май 2026 – настоящее время','May 2026 – Present'],
    stack: 'PHP 8.1–8.4, Symfony 6.4, MySQL, Redis, RabbitMQ, Elasticsearch, ClickHouse, Docker, GitLab CI/CD, PHPUnit, Pest, Playwright, PHPStan, Sentry, Grafana.',
  },
  {
    role: ['Solo Founder / Backend Lead','Solo Founder / Backend Lead'],
    company: ['MinerDash','MinerDash'],
    dates: ['Март 2024 – май 2026','March 2024 – May 2026'],
    bullets: [
      ['Разработал SaaS для промышленного майнинга от архитектуры до биллинга. Агрегатор цен собирал предложения более 20 поставщиков и обрабатывал свыше 6 000 запросов в сутки.',
       'Built a mining SaaS product from architecture through billing. Its pricing engine aggregated offers from over 20 suppliers and handled more than 6,000 requests per day.'],
      ['Реализовал учёт оборудования, интеграции с API майнинг-пулов и приём платежей в USDT со сверкой статусов транзакций.',
       'Implemented equipment tracking, mining pool API integrations and USDT payment processing with transaction status reconciliation.']
    ],
    stack:'PHP 8.4, Symfony 7, Symfony Messenger, REST API, MySQL, Twig, Telegram Bot API.'
  },
  {
    role: ['Backend PHP/Symfony Developer','Backend PHP/Symfony Developer'],
    company:['DVUE','DVUE'],
    dates:['Июль 2023 – февраль 2024','July 2023 – February 2024'],
    bullets:[
      ['Спроектировал схему MySQL и разработал REST API на Symfony 6. Снизил медианное время ответа API на 30% за счёт анализа планов запросов и оптимизации индексов.',
       'Designed the MySQL schema and developed a Symfony 6 REST API. Cut median API response time by 30% by profiling query plans and tuning indexes.'],
      ['Реализовал подписки с повторными попытками и вебхуками. Интегрировал Apple Pay, включая отмену платежей и возвраты.',
       'Implemented subscriptions with retries and webhooks, and integrated Apple Pay with support for cancellations and refunds.']
    ],
    stack:'PHP 8, Symfony 6, API Platform 3, Yii2, MySQL 8.2, Docker, Git.'
  },
  {
    role:['Backend PHP Developer','Backend PHP Developer'],
    company:['Финансовая организация (NDA)','Financial institution (NDA)'],
    dates:['Май 2021 – июнь 2023','May 2021 – June 2023'],
    bullets:[
      ['Спроектировал систему расчётов для группы компаний. Реализовал двойную запись с неизменяемой историей проводок, интеграции с банковскими API и сверку выписок.',
       'Designed a settlement system for a group of companies. Built a double-entry ledger with immutable transaction history, banking API integrations and statement reconciliation.'],
      ['Разработал личные кабинеты для просмотра балансов, истории операций и отправки платежей.',
       'Built customer portals for checking balances, viewing transaction history and initiating payments.']
    ],
    stack:'PHP 8, MySQL, REST API, Linux, jQuery.'
  },
  {
    role:['Главный программист (Lead Developer)','Lead Developer'],
    company:['Ecommpay','Ecommpay'],
    dates:['Июнь 2017 – апрель 2021','June 2017 – April 2021'],
    bullets:[
      ['Развивал бэкофис платёжной системы. Согласовывал API-контракты со смежными командами и проверял технические задания аналитиков.',
       'Developed the back office of a payment platform. Reviewed technical specifications and coordinated API contracts with other engineering teams.'],
      ['Внедрил горизонтальное шардирование таблиц в Percona, устранил N+1 запросы и построил полнотекстовый поиск на MySQL.',
       'Sharded tables horizontally in Percona, removed N+1 queries and built full-text search in MySQL.']
    ],
    stack:'PHP 7, Symfony 3.4, Percona 8.0, MySQL, Nginx, Git, Jira.'
  },
  {
    role:['Ведущий программист (Senior Developer)','Senior Developer'],
    company:['Финансовая организация (NDA)','Financial institution (NDA)'],
    dates:['Декабрь 2011 – июнь 2017','December 2011 – June 2017'],
    bullets:[
      ['Создал внутренние сервисы и клиентские разделы сайтов. Ввёл единые стандарты кода и регламент выкладки приложений.',
       'Built internal services and customer portals. Established coding standards and a deployment process for the applications.']
    ],
    stack:'PHP 5, MySQL, Apache, Linux, JavaScript, jQuery, Smarty.'
  },
];
module.exports = { profiles, highlights, jobs };

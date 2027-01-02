# Budget App — Design System v2

Дизайн-система для приложения на Ionic 8 + Vue 3. Основана на дизайне v2 (`docs/design/v2`) и текущем коде.
Визуальная версия с мокапами — в артефакте «Budget App Design System».

- Токены: `src/assets/theme/tokens.css` (префикс `--ds-`)
- Маппинг в Ionic: `src/assets/theme/variables.css` (`--ion-color-*` → `--ds-*`)
- UI-примитивы: `src/core/components/ui/` (`UiMoney`, `UiCategoryAvatar`, `UiDateDivider`, `UiEmptyState`)
- Guardrail: `stylelint.config.mjs` (`pnpm lint:css`, подключён в `lint-staged`)

## 1. Принципы

1. **Сумма — главный герой.** Крупные цифры, `tabular-nums`, пробел как разделитель тысяч (`282 254`), валюта мельче и
   светлее.
2. **Спокойный зелёный.** Бренд-градиент используется только в двух местах: hero-карта суммы и главная кнопка. Всё
   остальное — нейтральные поверхности.
3. **Одна строка — один паттерн.** Транзакция выглядит одинаково на главной, в «Все транзакции» и в отчётах.
4. **Никаких литералов в компонентах.** Только `--ds-*` или `--ion-*` переменные.

## 2. Статус аудита после P0

**Компонентов в `src/`:** 25 `.vue`-файлов · **Legacy-алиасов в `variables.css`:** 0 · **Сырых hex/`rgba()` в `src/**/*.vue`:** 0 · **Guardrail:** `pnpm lint:css` (`stylelint` + `postcss-html` + `stylelint-declaration-strict-value`)

### Покрытие токенами (после P0)

| Категория   | Состояние                                                                                                      |
|-------------|----------------------------------------------------------------------------------------------------------------|
| Цвета       | Все `.vue`-файлы используют семантические `--ds-*` (или `--ion-*`). Legacy-алиасы `--ion-color-bg-*`, `--ion-color-amount`, `--ion-color-light-grey` удалены из `variables.css`. |
| Типографика | 9 ролей `--ds-type-*` на шрифте Manrope; `Roboto` в `BaseHeader` убран; `clamp()` с `--ds-*` границами применяется только в `TotalAmountCard.vue`. |
| Радиусы     | Только `--ds-radius-sm/md/lg/pill` (и `0`).                                                                    |
| Отступы     | Сетка 4px (`--ds-space-*`, `--ds-gutter`, `--ds-row-gap`, `--ds-section-gap`).                                 |

### Исправленные ошибки темы (P0 ✅)

| Проблема                                                                            | Где                      | Статус |
|-------------------------------------------------------------------------------------|--------------------------|--------|
| `--ion-color-tertiary-rgb: 0,0,0`, shade `#000`, tint `#1a1a1a` при цвете `#ff9f1c` | `variables.css`          | ✅ Исправлено (`255, 159, 28` / `#e08c19` / `#ffa933`) |
| Заголовок страницы в `Roboto`, всё остальное в Manrope                              | `BaseHeader.vue`         | ✅ Исправлено (`--ds-type-title-lg-*`) |
| `tab="categories"` у кнопки Reports                                                 | `TabsPage.vue`           | ✅ Исправлено (`tab="reports"`) |
| Мятный текст `#d0fde4` на конце градиента `#40916c` — 3.4:1                         | `TotalAmountCard.vue`    | ✅ Исправлено (конец градиента `--ds-green-700` `#2d6a4f` → 5.7:1) |
| Плейсхолдер суммы `#dadddf` на `#f2f4f4` — 1.2:1                                    | `TransactionForm.vue`    | ✅ Исправлено (`--ds-text-placeholder`, суффикс «KGS») |

### Консистентность экранов (после P0)

| Экран / модалка                    | Статус | Что реализовано в P0                                                                                   |
|------------------------------------|--------|--------------------------------------------------------------------------------------------------------|
| Transactions (`TransactionsPage`)  | v2 ✅  | `TotalAmountCard`, `TransactionList`, карточные строки `TransactionListItem`, `UiDateDivider`, `UiEmptyState` |
| New transaction (`AddTransactionPage`) | v2 ✅ | Единая форма `TransactionForm`, доступный `CategoriesForm` (`role="radiogroup"`/`role="radio"`)        |
| Reports (`ReportsPage`)            | v2 ✅  | `TotalAmountCard`, `ReportFilters` (однострочный pill-трек `role="group"` / `<button aria-pressed>`), сортировка по сумме, полосы доли в `ReportListHeader` |
| All transactions (`AllTransactionsModal`) | v2 ✅ | Карточные строки `TransactionListItem`, общий `UiDateDivider`, кнопка «Close» в стиле ghost            |
| Update transaction (`UpdateItemModal`) | v2 ✅ | Переведена на общую форму `TransactionForm` (единый стиль с добавлением)                              |
| Backup & Sync (`BackupModal`)      | v2 ✅  | Фон `--ds-bg-app`, секции `.backup-section` на `--ds-space-*`, типографика и цвета `--ds-type-*` / `--ds-text-*` |

### Компоненты (текущее состояние после P0)

| Компонент                                | Файл                                                                 | Статус                                                       |
|------------------------------------------|----------------------------------------------------------------------|--------------------------------------------------------------|
| `UiMoney`                                | `src/core/components/ui/UiMoney.vue`                                 | ✅ `value`, `size`, `currency`, `tone` (режим `hidden` — P1) |
| `UiCategoryAvatar`                       | `src/core/components/ui/UiCategoryAvatar.vue`                        | ✅ `icon`, `size`, `tone` (единый для списков, форм и отчётов) |
| `UiDateDivider`                          | `src/core/components/ui/UiDateDivider.vue`                           | ✅ `date` («Today», «Yesterday», `ddd, D MMM`), `total`, `sticky` |
| `UiEmptyState`                           | `src/core/components/ui/UiEmptyState.vue`                            | ✅ `title`, `description`, `icon`, `actionLabel` / слот `action` |
| `BaseHeader`                             | `src/core/components/BaseHeader.vue`                                 | ✅ `--ds-bg-app`, `--ds-type-title-lg-*`, слот `#buttons`, `showSyncIndicator`, `loading` |
| `TotalAmountCard`                        | `src/core/components/TotalAmountCard.vue`                            | ✅ Общая hero-карта для Transactions и Reports, fluid `clamp()` |
| `BackupModal`                            | `src/core/components/BackupModal.vue`                                | ✅ Токены DS v2 (`--ds-bg-app`, `--ds-space-*`, `--ds-type-*`, `--ds-text-*`) для бэкапа и облачной синхронизации |
| `TransactionForm`                        | `src/modules/transactions/components/TransactionForm.vue`            | ✅ Общая форма для `AddTransactionForm` и `UpdateItemModal`  |
| `CategoriesForm`                         | `src/modules/categories/components/CategoriesForm.vue`               | ✅ `role="radiogroup"`, `<button role="radio">`, стрелки, цвета категорий |
| `TransactionList` / `TransactionListItem` / `SlideListItem` / `TransactionListSkeleton` | `src/modules/transactions/components/` | ✅ Карточные строки, свайп Edit/Remove, оптимистичный Undo-toast (5 с), skeleton-загрузка |
| `ReportFilters` / `ReportList` / `ReportListHeader` / `ReportListItem` | `src/modules/reports/components/`       | ✅ Однострочный pill-трек (`role="group"`, `aria-pressed`), сортировка по сумме, полоса доли |
| `TabsPage`                               | `src/views/TabsPage.vue`                                             | ✅ `tab="reports"`, `--ds-bg-selected`, `--ds-type-caption-size` (FAB-кнопка «Добавить» — P1) |

## 3. Токены

Полный список — в `tokens.css`. Коротко:

### Цвет (семантика)

| Токен                    | Значение            | Для чего                       |
|--------------------------|---------------------|--------------------------------|
| `--ds-bg-app`            | `#f2f4f4`           | фон всех страниц **и** шапки   |
| `--ds-bg-surface`        | `#ffffff`           | строки, карточки               |
| `--ds-bg-subtle`         | `#edf0ef`           | поля ввода, невыбранные плитки |
| `--ds-bg-selected`       | `#dde7d1`           | выбранная плитка, активный таб |
| `--ds-bg-brand-gradient` | `#1b4332 → #2d6a4f` | hero-карта, главная кнопка     |
| `--ds-text-primary`      | `#2f2f2f`           | основной текст                 |
| `--ds-text-secondary`    | `#5f5f5f`           | категория, дата, валюта        |
| `--ds-text-heading`      | `#325647`           | заголовки страниц и секций     |
| `--ds-text-on-brand`     | `#d0fde4`           | текст на градиенте             |
| `--ds-border-default`    | `#dadbdc`           | обводка строк и плиток         |

### Цвета категорий

Каждой категории — пара `--ds-cat-<icon>-bg` / `--ds-cat-<icon>-fg` (контраст иконки ≥ 6.8:1). Ключ совпадает с
`PredefinedIcon` из `core/utils/icons.ts`, поэтому цвет выбирается автоматически. Цвет категории — только для аватара,
**никогда** для суммы или текста.

### Типографика (Manrope)

| Роль         | Размер / вес                 | Где                                  |
|--------------|------------------------------|--------------------------------------|
| display      | 52 / 800                     | сумма в hero                         |
| amount-input | 48 / 700                     | ввод суммы                           |
| title-lg     | 28 / 800                     | заголовок страницы                   |
| title        | 20 / 700                     | «Recent expenses», «Spend breakdown» |
| body-lg      | 17 / 600                     | название транзакции, сумма в строке  |
| body         | 16 / 500                     | инпуты, кнопки                       |
| label        | 14 / 500                     | подписи плиток, категория в строке   |
| caption      | 12 / 600                     | валюта, даты, подписи табов          |
| overline     | 12 / 600, UPPERCASE, +0.12em | «TODAY», «MONTHLY SPENDING»          |

16 размеров → 9 ролей. Минимальный размер текста — 12px (`--ds-type-caption-size`).

### Отступы, радиусы, тени, движение

- Отступы: сетка 4px, `--ds-space-1…10`. Поля страницы — `--ds-gutter` (16), между строками — 8, между секциями — 24.
- Радиусы: `sm 12` (аватар), `md 16` (строка, плитка), `lg 24` (hero, bottom sheet), `pill` (кнопки, чипы, текстовые
  поля).
- Тени: только `--ds-shadow-hero` на hero-карте и главной кнопке. Строки — обводка без тени.
- Движение: `fast 120ms` нажатие, `base 200ms` выбор/раскрытие, `slow 320ms` шторка. Учитывать `prefers-reduced-motion`.

## 4. Компоненты

Предлагаемые имена с префиксом `Ui`, папка `src/core/components/ui/`.

### UiPageHeader (сейчас `BaseHeader`)

Крупный заголовок слева, фон `--ds-bg-app` (без полосы), опционально back / action справа и прогресс-бар.

| Prop       | Тип               | По умолчанию | Описание                             |
|------------|-------------------|--------------|--------------------------------------|
| `title`    | `string`          | —            | заголовок                            |
| `back`     | `string \| false` | `false`      | `default-href` для back-кнопки       |
| `loading`  | `boolean`         | `false`      | тонкий `ion-progress-bar` под шапкой |
| слот `end` | —                 | —            | кнопки справа («Готово», «Закрыть»)  |

### UiMoney

Единый вывод суммы. Форматирование через `formatAmount`, `tabular-nums`.

| Prop       | Тип                                 | По умолчанию | Описание                     |
|------------|-------------------------------------|--------------|------------------------------|
| `value`    | `number`                            | —            | сумма в сомах                |
| `size`     | `'sm' \| 'md' \| 'lg' \| 'display'` | `'md'`       | 14 / 17 / 20 / 52            |
| `currency` | `boolean`                           | `true`       | показывать «KGS»             |
| `hidden`   | `boolean`                           | `false`      | режим приватности: `••• •••` |
| `tone`     | `'default' \| 'on-brand'`           | `'default'`  | цвет                         |

```vue

<script setup lang="ts">
  import { computed } from 'vue';
  import { formatAmount } from '@/core/utils';

  const { value, size = 'md', currency = true, hidden = false, tone = 'default' } = defineProps<{
    value: number;
    size?: 'sm' | 'md' | 'lg' | 'display';
    currency?: boolean;
    hidden?: boolean;
    tone?: 'default' | 'on-brand';
  }>();

  const text = computed(() => (hidden ? '••• •••' : formatAmount(value)));
</script>

<template>
  <span class="money" :class="[`money--${size}`, `money--${tone}`]">
    <span class="money__value">{{ text }}</span>
    <span v-if="currency" class="money__currency">KGS</span>
  </span>
</template>

<style scoped>
  .money {
    display: inline-flex;
    align-items: baseline;
    gap: 0.3em;
    font-variant-numeric: var(--ds-font-numeric);
    color: var(--ds-text-primary);
    white-space: nowrap;
  }

  .money--on-brand {
    color: var(--ds-text-on-brand);
  }

  .money__value {
    font-weight: var(--ds-type-body-lg-weight);
  }

  .money__currency {
    font-size: 0.5em;
    font-weight: var(--ds-type-caption-weight);
    opacity: 0.7;
  }

  .money--sm {
    font-size: var(--ds-type-label-size);
  }

  .money--md {
    font-size: var(--ds-type-body-lg-size);
  }

  .money--lg {
    font-size: var(--ds-type-title-size);
  }

  .money--display {
    font-size: var(--ds-type-display-size);
    line-height: var(--ds-type-display-line);
  }

  .money--display .money__value {
    font-weight: var(--ds-type-display-weight);
  }

  .money--display .money__currency {
    font-size: 0.42em;
  }
</style>
```

### UiCategoryAvatar

Единый аватар категории для `TransactionListItem`, `ReportListHeader` и `CategoriesForm`.

| Prop   | Тип                     | По умолчанию | Описание                   |
|--------|-------------------------|--------------|----------------------------|
| `icon` | `string`                | —            | ключ иконки или URL        |
| `size` | `'sm' \| 'md'`          | `'md'`       | 40 / 48                    |
| `tone` | `'category' \| 'brand'` | `'category'` | цвет категории или зелёный |

```vue

<script setup lang="ts">
  import { computed } from 'vue';
  import { getCategoryIconUrl } from '@/core/utils';

  const { icon, size = 'md', tone = 'category' } = defineProps<{
    icon: string;
    size?: 'sm' | 'md';
    tone?: 'category' | 'brand';
  }>();

  const key = computed(() => (icon?.startsWith('http') ? 'other' : icon?.replace('.png', '') || 'other'));
  const style = computed(() => ({
    '--avatar-bg': tone === 'brand' ? 'var(--ds-bg-selected)' : `var(--ds-cat-${key.value}-bg, var(--ds-cat-other-bg))`,
    '--avatar-fg': tone === 'brand' ? 'var(--ds-icon-brand)' : `var(--ds-cat-${key.value}-fg, var(--ds-cat-other-fg))`,
    '--avatar-mask': `url(${getCategoryIconUrl(icon)})`,
  }));
</script>

<template>
  <span class="avatar" :class="`avatar--${size}`" :style="style" aria-hidden="true"><span class="avatar__icon" /></span>
</template>

<style scoped>
  .avatar {
    display: inline-grid;
    place-items: center;
    flex: none;
    border-radius: var(--ds-radius-sm);
    background: var(--avatar-bg);
  }

  .avatar--sm {
    width: var(--ds-avatar-sm);
    height: var(--ds-avatar-sm);
  }

  .avatar--md {
    width: var(--ds-avatar-md);
    height: var(--ds-avatar-md);
  }

  .avatar__icon {
    width: 55%;
    height: 55%;
    background: var(--avatar-fg);
    mask: var(--avatar-mask) center / contain no-repeat;
    -webkit-mask: var(--avatar-mask) center / contain no-repeat;
  }
</style>
```

### UiTransactionRow (сейчас `TransactionListItem` + обёртка в `SlideListItem`)

| Prop          | Тип                    | По умолчанию | Описание                                                        |
|---------------|------------------------|--------------|-----------------------------------------------------------------|
| `transaction` | `Transaction`          | —            | данные                                                          |
| `variant`     | `'card' \| 'flat'`     | `'card'`     | карточка (главная, «Все») или строка внутри аккордеона (отчёты) |
| `meta`        | `'category' \| 'date'` | `'category'` | что во второй строке                                            |
| `swipeable`   | `boolean`              | `false`      | Edit / Remove по свайпу                                         |
| `hidden`      | `boolean`              | `false`      | скрыть сумму                                                    |

| Состояние | Вид                                                                           |
|-----------|-------------------------------------------------------------------------------|
| Default   | `--ds-bg-surface`, обводка `--ds-border-default`, радиус `md`                 |
| Pressed   | фон `--ds-bg-subtle`, `fast`                                                  |
| Swiped    | слева Edit (`--ds-bg-selected` / `--ds-text-brand`), справа Remove (`danger`) |
| Loading   | skeleton: аватар + 2 полосы + сумма (`ion-skeleton-text`)                     |

Валюта в строке не показывается — она уже есть в hero и заголовке секции.

### UiDateDivider

Одинаковый на главной и в модалке. Текст: «Сегодня», «Вчера», дальше «Пт, 25 сентября». Справа — сумма за день
(`UiMoney size="sm" :currency="false"`). Стиль: overline, `--ds-text-secondary`, sticky в длинном списке.

### UiAmountHero (объединяет `TotalAmount` и `ReportTotalAmount`)

| Prop     | Тип                 | Описание                                             |
|----------|---------------------|------------------------------------------------------|
| `label`  | `string`            | «Расходы за месяц»                                   |
| `amount` | `number`            | сумма                                                |
| `period` | `string`            | статичная подпись «September 2026» (переключатель месяца отложен в P1 #62) |
| `delta`  | `number \| null`    | % к прошлому периоду: «+12% к августу»               |
| `hidden` | `boolean` (v-model) | глаз — режим приватности (был в v1)                  |

Фон `--ds-bg-brand-gradient`, радиус `lg`, `--ds-shadow-hero`. Состояния: loading (skeleton в сумме), hidden.

### UiCategoryPicker (сейчас `CategoriesForm`)

Сетка 3 колонки, gap 8. Плитка: аватар категории + подпись `label`.

| Состояние | Вид                                                                                         |
|-----------|---------------------------------------------------------------------------------------------|
| Default   | фон `--ds-bg-surface`, обводка `--ds-border-default`, иконка в цвете категории              |
| Selected  | фон `--ds-bg-selected`, обводка 2px `--ds-green-600`, галочка в углу, `aria-checked="true"` |
| Focus     | outline 2px `--ds-border-focus`                                                             |

Доступность: контейнер `role="radiogroup" aria-label="Категория"`, плитка — `<button role="radio">`, стрелки меняют
выбор. Первыми показывать 6 самых частых категорий пользователя.

### UiTextField / UiAmountInput

- `UiTextField`: pill, высота `--ds-control-height`, фон `--ds-bg-subtle`, label сверху (связан через `id`),
  подсказка/ошибка под полем (`--ds-text-danger`). Используется и в Add, и в Update.
- `UiAmountInput`: `inputmode="numeric"`, автофокус при входе на экран, плейсхолдер `0`, суффикс «KGS», ошибка «Введите
  сумму» инлайн вместо toast.

### UiButton

| Вариант     | Использование                                                                        |
|-------------|--------------------------------------------------------------------------------------|
| `primary`   | одна на экран: «Добавить расход», «Сохранить». Градиент, pill, `--ds-control-height` |
| `secondary` | обводка `--ds-border-strong`, прозрачный фон: «Все», «Отмена»                        |
| `ghost`     | текст `--ds-text-brand`: «Закрыть» в шапке модалки                                   |
| `danger`    | подтверждение удаления                                                               |

Состояния: disabled — `opacity: .45`, градиент заменяется на `--ds-neutral-200`; loading — спиннер + текст остаётся
(«Сохраняем…»). Текст без UPPERCASE.

### UiSegment (фильтры периода)

Вместо 4 чипов в 2 строки — `ion-segment` в одну строку: «Месяц · Прошлый · Год · Прошлый год», либо горизонтально
скроллящиеся чипы. Выбранный — `--ds-bg-surface` + тень `sm` на подложке `--ds-bg-subtle`.

### UiCategoryBreakdown (сейчас `ReportListHeader`)

Строка: аватар `sm`, название, доля `%`, сумма и горизонтальная полоса доли (цвет `--ds-green-600`, трек
`--ds-bg-subtle`, высота 6, радиус pill). Сортировка по убыванию суммы. По тапу раскрываются транзакции
(`UiTransactionRow variant="flat" meta="date"`).

### UiEmptyState

Иконка в круге `--ds-bg-selected`, заголовок `title`, текст `body` `--ds-text-secondary`, primary-кнопка. Пример:
«Расходов пока нет» / «Добавьте первую покупку — она появится здесь» / «Добавить расход».

### Tab bar

Три таба остаются, но «Добавить» — центральная круглая кнопка 56px с градиентом (не таб с back-кнопкой). Подписи —
`caption` 12px, без UPPERCASE. Активный таб — пилюля `--ds-bg-selected`. Экран добавления открывается как modal/sheet
поверх текущего таба и после сохранения закрывается, возвращая пользователя туда, откуда он пришёл.

## 5. Паттерны

- **Добавление расхода:** сумма (автофокус) → категория → описание (опционально, с подсказками из прошлых названий) →
  «Добавить расход». Кнопка неактивна, пока нет суммы и категории; ошибки инлайн. После сохранения — haptic
  (`@capacitor/haptics`) и toast «Расход добавлен».
- **Удаление:** свайп → Remove → строка исчезает, toast «Удалено · Отменить» (5 с) вместо alert.
- **Редактирование:** та же форма, что добавление, в bottom sheet (`breakpoints=[0, 0.9]`), заголовок «Изменить расход»,
  кнопка «Сохранить».
- **Загрузка:** skeleton-строки при первой загрузке, `ion-progress-bar` только при обновлении.
- **Toast:** сверху, 2 с, success/danger через `useToast` — оставить как есть, тексты по-человечески («Не удалось
  сохранить. Проверьте интернет и попробуйте снова»).

## 6. Доработки по продукту (приоритеты)

**P0 — починить консистентность (выполнено ✅)**

1. ✅ Подключить `tokens.css`, убрать литералы из `.vue`, починить tertiary и Roboto.
2. ✅ Перевести Reports и `BackupModal` на v2: hero-итог (`TotalAmountCard`), сегмент периода, сортировка по сумме, полосы доли.
3. ✅ Модалку Update переделать на общую форму `TransactionForm`.
4. ✅ Модалку «Все транзакции» — на карточные строки и общий `UiDateDivider`.
5. ✅ Плитки категорий: `role="radiogroup"` / `role="radio"`, выраженное выбранное состояние, цвета категорий.
6. ✅ Удалить legacy-алиасы из `variables.css` и закрепить контракт через `stylelint` (`pnpm lint:css` + `lint-staged`).

**P1 — улучшить ежедневное использование**

7. Переключатель месяца в hero (на паузе в #62; подпись периода переведена в статичный текст без вида кнопки в #66).
8. Сравнение с прошлым месяцем в hero.
9. Режим приватности (глаз из v1).
10. Центральная кнопка «Добавить» в таб-баре, экран добавления как sheet.
11. ✅ Undo вместо alert при удалении; skeleton-загрузка.
12. Сумма за день в разделителях дат; поиск в «Все транзакции».

**P2 — развитие**

13. Лимиты по категориям (бюджет месяца + прогресс-бар в отчётах).
14. Тёмная тема (черновик токенов уже в `tokens.css`).
15. Подсказки названий по истории («Kulikov», «Globus»).
16. Локализация RU/KY/EN — сейчас интерфейс на английском, даты через dayjs уже поддерживают локали.

## 7. Миграция (P0 завершён ✅)

1. ✅ `tokens.css` подключён в `variables.css`.
2. ✅ Созданы примитивы `src/core/components/ui/` (`UiMoney`, `UiCategoryAvatar`, `UiDateDivider`, `UiEmptyState`), дубли заменены.
3. ✅ Все экраны и модалки переведены на DS v2: Transactions → Add/Update (`TransactionForm`, `CategoriesForm`) → Reports → `AllTransactionsModal` → `BackupModal`.
4. ✅ Legacy-алиасы (`--ion-color-bg-*`, `--ion-color-amount`, `--ion-color-light-grey`) удалены из `src/assets/theme/variables.css`.
5. ✅ Настроен `stylelint` (`stylelint.config.mjs`, `postcss-html`, `stylelint-declaration-strict-value` для `color`, `background`, `background-color`, `border-color`, `border-radius`, `font-size`, `font-family`), добавлен скрипт `pnpm lint:css` и хук в `lint-staged`.

# Notes

## Feature 1

### Prompt

````text
Створи сторінку-каталог з картками персонажів «Рік і Морті» (зображення, ім'я, статус, вид).
Дані бери з Rick and Morty API.
Документація API: https://rickandmortyapi.com/documentation
Стек: Vite + React + Tailwind CSS.
Готово, коли на сторінці відображається сітка з 20 карток персонажів із картинкою, ім'ям, статусом і видом; під час завантаження видно індикатор завантаження; у разі помилки запиту (перевірити через підміну URL або офлайн-режим у DevTools) відображається зрозуміле повідомлення про помилку.
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 1» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.
````

### Plan changes

None

### Plan

#### Каталог персонажів «Рік і Морті»

##### Context

Репозиторій порожній (лише README.md і NOTES.md). Потрібна сторінка-каталог із сіткою карток персонажів (картинка, ім'я, статус, вид) з Rick and Morty API, зі станами завантаження та помилки. Рішення за відповідями користувача: TypeScript, інтерфейс англійською (значення з API без змін), перша сторінка + пагінація Prev/Next, проєкт Vite у корені репозиторію, Tailwind v4 через `@tailwindcss/vite`.

##### Кроки

1. **NOTES.md (першим кроком після затвердження):** додати розділ `## Feature 1` з підрозділами `### Prompt` (промпт без змін), `### Plan changes` (українською, що користувач просив змінити в плані, або `None`) і `### Plan` (цей план без змін, заголовки знижені на три рівні).
2. **Скафолд Vite у корені:** `npm create vite@latest . -- --template react-ts` (існуючі README.md/NOTES.md не перезаписувати), `npm install`.
3. **Tailwind v4:** `npm i tailwindcss @tailwindcss/vite`; додати `tailwindcss()` у `vite.config.ts`; у `src/index.css` залишити лише `@import "tailwindcss";`. Прибрати шаблонні стилі (`App.css`, демо-контент).
4. **API-шар** `src/api/characters.ts`: типи `Character` (id, name, status, species, image) і `CharactersResponse` (`info.pages`, `results`); `fetchCharacters(page, signal)` до `https://rickandmortyapi.com/api/character?page=N`; при `!res.ok` кидає `Error` зі статусом.
5. **Хук** `src/hooks/useCharacters.ts`: стан `status: loading | error | success`, `characters`, `totalPages`, `page`; `AbortController` для скасування запиту при зміні сторінки/розмонтуванні; функція `retry`.
6. **Компоненти** (`src/components/`):
   - `CharacterCard` — зображення (`loading="lazy"`, `alt` = ім'я), ім'я, бейдж статусу (колір: Alive зелений, Dead червоний, unknown сірий), вид.
   - `CharacterGrid` — адаптивна сітка (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`).
   - `Spinner` — індикатор завантаження з `role="status"` і текстом «Loading characters…».
   - `ErrorMessage` — зрозуміле повідомлення («Couldn't load characters. Check your connection and try again.») з кнопкою Retry, `role="alert"`.
   - `Pagination` — кнопки Prev/Next + «Page X of Y», вимкнені на краях і під час завантаження.
7. **`App.tsx`:** заголовок, вибір між Spinner / ErrorMessage / Grid + Pagination.
8. **README.md:** короткі команди запуску.

##### Критичні файли

`vite.config.ts`, `src/index.css`, `src/App.tsx`, `src/api/characters.ts`, `src/hooks/useCharacters.ts`, `src/components/*`, `NOTES.md`.

##### Перевірка (у браузері через Claude in Chrome, `npm run dev`)

- Сітка: рівно 20 карток на сторінці 1, у кожній є картинка (naturalWidth > 0), ім'я, статус, вид (перевірити через DOM/JS).
- Індикатор завантаження: побачити Spinner (затримка запиту/троттлінг мережі або скріншот одразу після навігації).
- Помилка: заблокувати запит до `rickandmortyapi.com` (блокування URL у мережі / підміна URL у коді тимчасово / офлайн) → видно повідомлення та Retry; Retry після відновлення мережі працює.
- Пагінація: Next → сторінка 2 з 20 картками; Prev на сторінці 1 вимкнена.
- Консоль: прочитати повідомлення консолі й навести всі помилки/попередження.
- `npm run build` і `npm run lint` без помилок.
- У звіті окремо вказати: що перевірив, що побачив, чого не перевірив (напр. інші браузери, мобільні розміри, якщо не перевірялися).

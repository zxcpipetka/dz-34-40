# dz34-40 — Книга контактів

Застосунок створено на основі [шаблону React-проєкту GoIT](https://github.com/goitacademy/react-homework-template). Стан керується Redux Toolkit, контакти зберігаються у нормалізованій формі через `createEntityAdapter`, а завантаження та зміни синхронізуються з MockAPI.

## Налаштування MockAPI

1. Створіть ресурс `contacts` у своєму проєкті на [mockapi.io](https://mockapi.io/).
2. Додайте до ресурсу поля `name` і `number` типу `String`. MockAPI самостійно створює `id`.
3. Скопіюйте URL ресурсу, що закінчується на `/contacts`.
4. Створіть у корені проєкту файл `.env.local` на основі `.env.example` і вкажіть URL:

   ```env
   REACT_APP_CONTACTS_API_URL=https://YOUR_PROJECT.mockapi.io/api/v1/contacts
   ```

`.env.local` не додається до Git. Після його створення перезапустіть сервер розробки.

## Запуск локально

```bash
npm install
npm start
```

Для перевірки та production-збірки:

```bash
npm run lint:js
npm run build
```

## Деплой на GitHub Pages

Workflow `.github/workflows/deploy.yml` збирає застосунок після push у `main` і публікує папку `build` у `gh-pages`. У налаштуваннях GitHub-репозиторію створіть Actions repository variable `REACT_APP_CONTACTS_API_URL` зі своїм URL MockAPI. Також перевірте значення `homepage` у `package.json`, дозвіл Actions на запис і джерело GitHub Pages (`gh-pages`).

Поточне значення `homepage` налаштоване для `zxcpipetka/dz-34-40`; змініть його, якщо використовуватимете інший репозиторій.

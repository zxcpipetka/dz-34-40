# dz34-40 — Книга контактів

Застосунок створено на основі [шаблону React-проєкту GoIT](https://github.com/goitacademy/react-homework-template). Redux Toolkit зберігає контакти в нормалізованій формі через `createEntityAdapter`, а авторизація та контакти синхронізуються з [GoIT Connections API](https://connections-api.goit.global/docs/).

## Можливості

- Реєстрація та вхід через `/register` і `/login`.
- Приватна сторінка контактів на `/contacts`.
- Відновлення користувача за збереженим JWT.
- Створення, фільтрація та видалення особистих контактів.

## Запуск локально

```bash
npm install
npm start
```

API підключений до `https://connections-api.goit.global`; додатковий локальний URL налаштовувати не потрібно.

Для перевірки та production-збірки:

```bash
npm run lint:js
npm run build
```

## Деплой на GitHub Pages

Workflow `.github/workflows/deploy.yml` збирає застосунок після push у `main` і публікує папку `build` у `gh-pages`. У налаштуваннях репозиторію GitHub Pages має бути ввімкнений для гілки `gh-pages` та папки `/(root)`.

Поточне значення `homepage` налаштоване для `zxcpipetka/dz-34-40`; змініть його, якщо використовуватимете інший репозиторій.

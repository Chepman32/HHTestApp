# Mecenate Feed

Тестовое задание на React Native + Expo. В приложении реализован экран ленты публикаций с курсорной пагинацией, pull-to-refresh, обработкой платных постов и экраном ошибки с повторной загрузкой.

## Стек

- Expo
- React Native
- TypeScript
- React Query
- MobX
- AsyncStorage

## Как запустить

1. Установить зависимости:

```bash
npm install
```

2. Запустить Expo:

```bash
npx expo start
```

3. Открыть приложение:

- `i` для iOS Simulator
- `a` для Android Emulator
- Expo Go на физическом устройстве

Если удобнее, можно использовать готовые скрипты:

```bash
npm run ios
npm run android
```

## Переменные окружения

Дополнительные переменные окружения не нужны.

Приложение работает напрямую с тестовым API:

- `https://k8s.mectest.ru/test-app/posts`

Для авторизации на первом запуске генерируется UUID. Он сохраняется в `AsyncStorage` и дальше используется как `Bearer`-токен.

## Проверка

Проверка типов:

```bash
npm run typecheck
```
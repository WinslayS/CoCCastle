# CoCArmy — Clan Castle Defense

Локальный мини-сайт для двух подборок: TH17–18 (55 мест) и TH19 (60 мест).

## Запуск
Откройте **clan_castle_local.html** в Chrome или Edge: это готовый автономный файл со всеми изображениями, CSS и JS внутри. Сервер, интернет, npm и установка зависимостей не нужны. Выберите ратушу и нажмите **Save PNG**. Экспортируется только инфографика без панели управления и футера, с шириной 2240 px. Прямые ссылки с `?slots=55` или `?slots=60` выбирают подборку при загрузке. Проверено в Chromium; другие браузеры отдельно не тестировались.

## Редактирование
- `combinations.js` — два набора составов, вместимость войск, альтернативы. Общие блоки складываются, из каждого блока `choose` выбирается ровно один вариант.
- `styles.css` — оформление.
- `render.js` — проверка вместимости, уникальности состава, правила заполнения и экспорт.
- `index.html` — раздельный редактируемый HTML.
- `assets/` — настоящие игровые WebP из CoCImage. `asset_sources.json` содержит пути и Git blob SHA.
- `validated_combinations.json` — развернутые составы обеих подборок.

После правок выполните `python build_standalone.py clan_castle_local.html`, чтобы собрать один новый HTML. Python использует только стандартную библиотеку. Можно также работать с раздельными файлами: `python -m http.server 8000`, затем открыть http://localhost:8000/index.html. Автономный HTML предпочтителен для открытия с диска и экспорта. Дополнительный скрипт `export_png.py` экспортирует один или оба плаката через Playwright (необязательная зависимость).

## Составы и проверка
TH19: сохранены все 26 ранее согласованных составов. TH17–18: 26 составов, из них 15 MAIN и 11 TEST. MAIN объединяет прежний гайд на 55 мест и рекомендации из источников, но не означает доказанную статистическую эффективность. TEST — гипотезы и более ситуативные варианты, включая 4 заданных пользователем эксперимента. Гоблины предпочтительны для оставшегося места рядом с Headhunter. Filler swaps: 2 Archers = 2 Goblins = 1 Minion по вместимости, не по боевой эффективности.

### Источники дополнительных вариантов на 55 мест (25.12.2026)
- AllClash: https://www.allclash.com/best-clan-war-defending-troops/ — TH17/18, опубликованные составы баз, которые авторы описывают как протестированные: 1 Ice Golem + 2 Furnaces + 4 Archers; 2 Ice Golems + Furnace + 7 Archers; 1 Ice Golem + Furnace + 2 Rocket Balloons + 1 Headhunter; 1 Ice Golem + Furnace + 3 Headhunters + 4 Archers; 1 Ice Golem + Furnace + 2 Rocket Balloons + 6 Archers; 2 Ice Golems + 2 Witches + 1 Goblin. Где предусмотрено, Archer заменен на Goblin по пользовательскому правилу.
- COCWarBase: https://cocwarbase.com/best-defensive-clan-castle-troops/ — 2 Ice Golems + Furnace + Balloon + Minion.
- Reddit: https://www.reddit.com/r/ClashOfClans/comments/1wlccek — опыт с четырьмя Super Minions, Balloon и Minion.
- Reddit: https://www.reddit.com/r/ClashOfClans/comments/1ro230i — 55 Archers как эксперимент против некоторых атак.
- Reddit: https://www.reddit.com/r/ClashOfClans/comments/1r5sqtx/best_clan_castle_troops_against_throwers/ — опыт Ice Hound + Ice Golem.
- TH17/18 base recommendation: https://cocbaseslayouts.com/town-hall-18/trophy-base-2526k/ — 2 Ice Golems + Super Minion + Headhunter + 7 Archers, в подборке Goblins вместо Archers.

Не проводились собственные атаки в игре. Проверка вместимости не равнозначна проверке эффективности. TH17/18 используют одинаковую максимальную вместимость войск; не утверждается, что атаки на обоих уровнях одинаковы. Все изображения относятся к игровому фан-контенту Supercell; источник — CoCImage (сторонний архив). Game art © Supercell; это не официальный продукт Supercell.

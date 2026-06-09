# cheburchat.com

Лендинг и страницы [Чебурчата](https://cheburchat.com) — статический сайт без сборки (HTML/CSS + немного JS).

## Структура

```
index.html        — лендинг
install/           — /install (страница установки; канонический URL из приглашений в чате)
privacy/           — /privacy (политика конфиденциальности)
assets/css/        — tokens.css (Privacy Ledger) + site.css
assets/js/site.js  — reveal-анимации, FAQ-аккордеон
assets/img/        — лого, иконка, скриншоты
CNAME              — домен для GitHub Pages
```

## Локальный просмотр

```bash
cd site && python3 -m http.server 8848
# открыть http://127.0.0.1:8848/
```

## Деплой

GitHub Pages из корня этого репозитория. Домен `cheburchat.com` задаётся файлом `CNAME` + DNS-записями у регистратора (A-записи на IP GitHub Pages + `www` CNAME на `<user>.github.io`). HTTPS GitHub выдаёт автоматически.

Документация продукта живёт в репозитории расширения, а не здесь.

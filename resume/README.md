# Обновление резюме

Запускайте команды из корня репозитория. Тексты и даты находятся в `resume/content.cjs`. Файл `resume/build.cjs` формирует страницы и DOCX. При обновлении проверяйте обе роли на двух языках. Файлы в `assets` публикуются, поэтому используйте только публичные сведения.

Для сборки нужны Node.js, npm, zip, LibreOffice и шрифт Arial. Для проверки нужны Python 3 и Poppler.

```sh
set -eu
build_dir=$(mktemp -d)
npm install --prefix "$build_dir" --no-audit --no-fund docx@9.18.0
NODE_PATH="$build_dir/node_modules" node resume/build.cjs
for doc in assets/Anton-Krekin-*.docx; do
    zip -d "$doc" '*/' >/dev/null || test "$?" -eq 12
done
office=soffice
if [ -x /Applications/LibreOffice.app/Contents/MacOS/soffice ]; then
    office=/Applications/LibreOffice.app/Contents/MacOS/soffice
fi
"$office" "-env:UserInstallation=file://$build_dir/office" --headless --convert-to pdf --outdir assets assets/Anton-Krekin-*.docx
python3 resume/check.py
```

Проверка сопоставляет текст в PDF и DOCX, проверяет даты, заголовок, ключевые слова и две страницы в каждом PDF. При изменении целевой роли обновите ожидаемые названия в тесте. Перед публикацией просмотрите обе страницы каждого документа.

let images = []
let index = 0

function get(id) {
    return document.getElementById(id);
}
// показываем картинку
function show() {
    const image = images[index];
    if (!image){
        get("counter").textContent = "Нет изображений"
        return;
    }
    get('original').src = `/api/images/${image.id}`;
    get('counter').textContent = `${index + 1} из ${images.length}`;
}

async function loadImages() {
    get('process').textContent = "Загружаю список...";

    try {
        const response = await fetch("/api/images");
        if (!response.ok){
            throw new Error(`Http ${response.status}`);
        }

        images = await response.json();
        index = 0;
        show();
        get('process').textContent = "";
    } catch(error){
        get("process").textContent = `Ошибка загрузки: ${error.message}`;
    }
}

get("upload").addEventListener("click", loadImages);

get("next").addEventListener("click", () => {
    // Проверяем, есть ли следующая картинка.
    if (index + 1 < images.length) {
        index += 1;
        show();
    }
});

get("back").addEventListener("click", () => {
    // У первой картинки индекс 0.
    if (index > 0) {
        index -= 1;
        show();
    }
})

get("binary").addEventListener("click", () => {
    // Берём картинку, которая сейчас открыта.
    const image = images[index];

    // Если ещё не нажали «Загрузка», обрабатывать нечего.
    if (!image) {
        return;
    }

    // Браузер отправит GET-запрос, FastAPI вызовет process(),
    // а полученный PNG появится в <img id="result">.
    get("result").src = `/api/process/${image.id}`;
})
;

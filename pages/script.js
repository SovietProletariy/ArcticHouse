const source = document.getElementById('pictures').innerHTML;
const template = Handlebars.compile(source);
const data = {
    data:[
        {
            head: "Характеристика производства отрасли",
            number: 1,
            conclusion: "АРКТИЧЕСКИЙ ПРОЕКТ ориентируется на новый тип производства"
        },
        {
            head: "Структура издержек",
            number: 2,
            conclusion: "Преимущество гибкости и величине FC"
        },
        {
            head: "Концентрация производства",
            number: 3,
            conclusion: "НЕДОСТАТОК - высокая концентрация (барьеры на рынке)"
        },
        {
            head: "Структура рынка",
            number: 4,
            conclusion: "Перспектива высокой R и П"
        },
        {
            head: "Синтетические волокна",
            number: 5,
            conclusion: "Возможности - снижение VC за счет более дешевого сырья"
        },
        {
            head: "Мировой рынок (характеристика)",
            number: 6,
            conclusion: ""
        },
        {
            head: "Моделирование мирового сбыта РФ",
            number: 7,
            conclusion: "УГРОЗА - низкий доступ к высоко рентабельным рынкам"
        },
        {
            head: "Общая характеристика отрасли",
            number: 8,
            conclusion: "ПЕРСПЕКТИВА на остальных рынках (30% сбыта)"
        },
        {
            head: "Шерстяное производство",
            number: 9,
            conclusion: "Расширение структуры сбыта"
        },
        {
            head: "Рынок чернил",
            number: 10,
            conclusion: "Рост предложения - чернила более доступны ниже VC"
        },
        {
            head: "Рынок текстильных изделий в РФ",
            number: 11,
            conclusion: "Рост сбыта  за счет роста рынка, выше TR и П"
        }
    ]
}
const htmlInput = template(data);
document.getElementById('main_article').innerHTML = htmlInput;
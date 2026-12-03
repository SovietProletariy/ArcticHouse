const source = document.getElementById('Nav').innerHTML;

const template = Handlebars.compile(source);

const data = {
    navPanel: [
        {
            name: "Инвесторам",
            desc: "investoram"
        },
        {
            name: "Бюджет",
            desc: "budget"
        },
        {
            name: "SWOT",
            desc: "swot"
        },
    ]
};

const htmlInput = template(data);

document.getElementById('htmlSection').innerHTML = htmlInput;
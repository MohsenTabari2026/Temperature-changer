"use strict";

/* ================================
   عناصر DOM
================================ */

const temperatureInput = document.getElementById("temperature");
const resultInput = document.getElementById("result");

const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");

const swapButton = document.getElementById("swapButton");

const formula = document.getElementById("formula");
const statusText = document.getElementById("statusText");


/* ================================
   نام فارسی واحدها
================================ */

const unitNames = {
    celsius: "سلسیوس",
    fahrenheit: "فارنهایت",
    kelvin: "کلوین"
};


/* ================================
   تبدیل همه واحدها به سلسیوس
================================ */

function toCelsius(value, unit) {

    switch (unit) {

        case "celsius":
            return value;

        case "fahrenheit":
            return (value - 32) * 5 / 9;

        case "kelvin":
            return value - 273.15;

        default:
            return value;
    }
}


/* ================================
   تبدیل سلسیوس به واحد مقصد
================================ */

function fromCelsius(value, unit) {

    switch (unit) {

        case "celsius":
            return value;

        case "fahrenheit":
            return (value * 9 / 5) + 32;

        case "kelvin":
            return value + 273.15;

        default:
            return value;
    }
}


/* ================================
   تبدیل اصلی
================================ */

function convertTemperature() {

    const rawValue = temperatureInput.value.trim();

    if (rawValue === "") {

        resultInput.value = "";

        formula.textContent =
            "برای مشاهده فرمول، یک مقدار وارد کنید.";

        statusText.textContent =
            "آماده برای تبدیل";

        return;
    }


    const value = Number(rawValue);

    if (!Number.isFinite(value)) {

        resultInput.value = "";

        formula.textContent =
            "مقدار واردشده معتبر نیست.";

        statusText.textContent =
            "ورودی نامعتبر";

        return;
    }


    const sourceUnit = fromUnit.value;
    const targetUnit = toUnit.value;


    /* تبدیل به سلسیوس و سپس به مقصد */

    const celsiusValue =
        toCelsius(value, sourceUnit);

    const result =
        fromCelsius(celsiusValue, targetUnit);


    /* نمایش نتیجه */

    resultInput.value =
        formatNumber(result);


    /* فرمول */

    formula.textContent =
        buildFormula(
            value,
            result,
            sourceUnit,
            targetUnit
        );


    statusText.textContent =
        `${unitNames[sourceUnit]} → ${unitNames[targetUnit]}`;
}


/* ================================
   فرمت عدد
================================ */

function formatNumber(number) {

    if (Math.abs(number) < 0.000001) {
        number = 0;
    }

    return Number(
        number.toFixed(4)
    ).toLocaleString("fa-IR");
}


/* ================================
   ساخت فرمول
================================ */

function buildFormula(
    value,
    result,
    source,
    target
) {

    if (source === target) {

        return `${value} ${unitNames[source]} = ${formatNumber(result)} ${unitNames[target]}`;
    }


    if (source === "celsius" && target === "fahrenheit") {

        return `(${value} × ۹/۵) + ۳۲ = ${formatNumber(result)}`;
    }


    if (source === "fahrenheit" && target === "celsius") {

        return `(${value} − ۳۲) × ۵/۹ = ${formatNumber(result)}`;
    }


    if (source === "celsius" && target === "kelvin") {

        return `${value} + ۲۷۳٫۱۵ = ${formatNumber(result)}`;
    }


    if (source === "kelvin" && target === "celsius") {

        return `${value} − ۲۷۳٫۱۵ = ${formatNumber(result)}`;
    }


    if (source === "fahrenheit" && target === "kelvin") {

        return `(${value} − ۳۲) × ۵/۹ + ۲۷۳٫۱۵ = ${formatNumber(result)}`;
    }


    if (source === "kelvin" && target === "fahrenheit") {

        return `(${value} − ۲۷۳٫۱۵) × ۹/۵ + ۳۲ = ${formatNumber(result)}`;
    }


    return `${formatNumber(result)} ${unitNames[target]}`;
}


/* ================================
   جابه‌جایی واحدها
================================ */

function swapUnits() {

    const oldFrom = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = oldFrom;

    convertTemperature();
}


/* ================================
   Event Listeners
================================ */

temperatureInput.addEventListener(
    "input",
    convertTemperature
);

fromUnit.addEventListener(
    "change",
    convertTemperature
);

toUnit.addEventListener(
    "change",
    convertTemperature
);

swapButton.addEventListener(
    "click",
    swapUnits
);


/* ================================
   اجرای اولیه
================================ */

convertTemperature();

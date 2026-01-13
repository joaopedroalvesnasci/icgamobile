const meses = document.querySelectorAll(".mes");

meses.forEach(mes => {
    const btn = mes.querySelector(".mes-btn");
    btn.addEventListener("click", () => {
        mes.classList.toggle("open");
    });
});

const plano2026 = {
    "Janeiro": [
        { dia: "01 - Jan", livro: "Gênesis.", cap: "1 - 3" },
        { dia: "02 - Jan", livro: "Gênesis.", cap: "4 - 7" },
        { dia: "03 - Jan", livro: "Gênesis.", cap: "8 - 11" },
        { dia: "04 - Jan", livro: "Jó.", cap: "1 - 5" },
        { dia: "05 - Jan", livro: "Jó.", cap: "6 - 9" },
        { dia: "06 - Jan", livro: "Jó.", cap: "10 - 13" },
        { dia: "07 - Jan", livro: "Jó.", cap: "14 - 16" },
        { dia: "08 - Jan", livro: "Jó.", cap: "17 - 20" },
        { dia: "09 - Jan", livro: "Jó.", cap: "21 - 23" },
        { dia: "10 - Jan", livro: "Jó.", cap: "24 - 28" },
        { dia: "11 - Jan", livro: "Jó.", cap: "29 - 31" },
        { dia: "12 - Jan", livro: "Jó.", cap: "32 - 34" },
        { dia: "13 - Jan", livro: "Jó.", cap: "35 - 37" },
        { dia: "14 - Jan", livro: "Jó.", cap: "38 - 39" },
        { dia: "15 - Jan", livro: "Jó.", cap: "40 - 42" },
        { dia: "16 - Jan", livro: "Gênesis.", cap: "12 - 15" },
        { dia: "17 - Jan", livro: "Gênesis.", cap: "16 - 18" },
        { dia: "18 - Jan", livro: "Gênesis.", cap: "19 - 21" },
        { dia: "19 - Jan", livro: "Gênesis.", cap: "22 - 24" },
        { dia: "20 - Jan", livro: "Gênesis.", cap: "25 - 26" },
        { dia: "21 - Jan", livro: "Gênesis.", cap: "27 - 29" },
        { dia: "22 - Jan", livro: "Gênesis.", cap: "30 - 31" },
        { dia: "23 - Jan", livro: "Gênesis.", cap: "32 - 34" },
        { dia: "24 - Jan", livro: "Gênesis.", cap: "35 - 37" },
        { dia: "25 - Jan", livro: "Gênesis.", cap: "38 - 40" },
        { dia: "26 - Jan", livro: "Gênesis.", cap: "41 - 42" },
        { dia: "27 - Jan", livro: "Gênesis.", cap: "43 - 46" },
        { dia: "28 - Jan", livro: "Gênesis.", cap: "46 - 47" },
        { dia: "29 - Jan", livro: "Gênesis.", cap: "48 - 50" },
        { dia: "30 - Jan", livro: "Êxodo.", cap: "1 - 4" },
        { dia: "31 - Jan", livro: "Êxodo.", cap: "5 - 7" },

    ],
    "Fevereiro": [
        { dia: "01 - Fev", livro: "Êxodo.", cap: "8 - 10" },
        { dia: "02 - Fev", livro: "Êxodo.", cap: "11 - 13" },
        { dia: "03 - Fev", livro: "Êxodo.", cap: "14 - 16" },
        { dia: "04 - Fev", livro: "Êxodo.", cap: "17 - 20" },
        { dia: "05 - Fev", livro: "Êxodo.", cap: "21 - 23" },
        { dia: "06 - Fev", livro: "Êxodo.", cap: "24 - 27" },
        { dia: "07 - Fev", livro: "Êxodo.", cap: "28 - 29" },
        { dia: "08 - Fev", livro: "Êxodo.", cap: "30 - 32" },
        { dia: "09 - Fev", livro: "Êxodo.", cap: "33 - 35" },
        { dia: "10 - Fev", livro: "Êxodo.", cap: "36 - 38" },
        { dia: "11 - Fev", livro: "Êxodo.", cap: "39 - 40" },
        { dia: "12 - Fev", livro: "Levítico.", cap: "1 - 4" },
        { dia: "13 - Fev", livro: "Levítico.", cap: "5 - 7" },
        { dia: "14 - Fev", livro: "Levítico.", cap: "8 - 10" },
        { dia: "15 - Fev", livro: "Levítico.", cap: "11 - 13" },
        { dia: "16 - Fev", livro: "Levítico.", cap: "14 - 15" },
        { dia: "17 - Fev", livro: "Levítico.", cap: "16 - 18" },
        { dia: "18 - Fev", livro: "Levítico.", cap: "19 - 21" },
        { dia: "19 - Fev", livro: "Levítico.", cap: "22 - 23" },
        { dia: "20 - Fev", livro: "Levítico.", cap: "24 - 25" },
        { dia: "21 - Fev", livro: "Levítico.", cap: "26 - 27" },
        { dia: "22 - Fev", livro: "Números.", cap: "1 - 2" },
        { dia: "23 - Fev", livro: "Números.", cap: "3 - 4" },
        { dia: "24 - Fev", livro: "Números.", cap: "5 - 6" },
        { dia: "25 - Fev", livro: "Números.", cap: "7" },
        { dia: "26 - Fev", livro: "Números.", cap: "8 - 10" },
        { dia: "27 - Fev", livro: "Números.", cap: "11 - 13" },
        { dia: "28 - Fev", livro: "Números.", cap: "14 - 15" },
    ],

    "Março": [
        { dia: "01 - Mar", livro: "Números.", cap: "16 - 20" },
        { dia: "02 - Mar", livro: "Números.", cap: "21 - 22" },
        { dia: "03 - Mar", livro: "Números.", cap: "23 - 35" },
        { dia: "04 - Mar", livro: "Números.", cap: "26 - 27" },
        { dia: "05 - Mar", livro: "Números.", cap: "28 - 30" },
        { dia: "06 - Mar", livro: "Números.", cap: "31 - 32" },
        { dia: "07 - Mar", livro: "Números.", cap: "33 - 34" },
        { dia: "08 - Mar", livro: "Números.", cap: "35 - 36" },
        { dia: "09 - Mar", livro: "Deuteronômio.", cap: "1 - 2" },
        { dia: "10 - Mar", livro: "Deuteronômio.", cap: "3 - 4" },
        { dia: "11 - Mar", livro: "Deuteronômio.", cap: "5 - 7" },
        { dia: "12 - Mar", livro: "Deuteronômio.", cap: "8 -10" },
        { dia: "13 - Mar", livro: "Deuteronômio.", cap: "11 -13" },
        { dia: "14 - Mar", livro: "Deuteronômio.", cap: "14 - 16" },
        { dia: "15 - Mar", livro: "Deuteronômio.", cap: "17 - 20" },
        { dia: "16 - Mar", livro: "Deuteronômio.", cap: "21 - 23" },
        { dia: "17 - Mar", livro: "Deuteronômio.", cap: "24 - 27" },
        { dia: "18 - Mar", livro: "Deuteronômio.", cap: "28" },
        { dia: "19 - Mar", livro: "Deuteronômio.", cap: "29 - 31" },
        { dia: "20 - Mar", livro: "Deuteronômio.", cap: "32 - 34" },
        { dia: "21 - Mar", livro: "Josué.", cap: "1 - 4" },
        { dia: "22 - Mar", livro: "Josué.", cap: "5 - 8" },
        { dia: "23 - Mar", livro: "Josué.", cap: "9 - 11" },
        { dia: "24 - Mar", livro: "Josué.", cap: "12 - 15" },
        { dia: "25 - Mar", livro: "Josué.", cap: "16 - 18" },
        { dia: "26 - Mar", livro: "Josué.", cap: "19 - 21" },
        { dia: "27 - Mar", livro: "Josué.", cap: "22 - 24" },
        { dia: "28 - Mar", livro: "Josué.", cap: "1 - 3" },
        { dia: "29 - Mar", livro: "Juízes.", cap: "3 - 5" },
        { dia: "30 - Mar", livro: "Juízes.", cap: "6 - 7" },
        { dia: "31 - Mar", livro: "Juízes.", cap: "8 - 9" },
    ],

    "Abril": [
        { dia: "01 - Abr", livro: "Juízes", cap: "10 - 12" },
        { dia: "02 - Abr", livro: "Juízes", cap: "13 - 15" },
        { dia: "03 - Abr", livro: "Juízes", cap: "16 - 18" },
        { dia: "04 - Abr", livro: "Juízes", cap: "19 - 21" },
        { dia: "05 - Abr", livro: "Rute", cap: "1 - 4" },
        { dia: "06 - Abr", livro: "1 Samuel", cap: "1 - 3" },
        { dia: "07 - Abr", livro: "1 Samuel", cap: "4 - 7" },
        { dia: "08 - Abr", livro: "1 Samuel", cap: "8 - 10" },
        { dia: "09 - Abr", livro: "1 Samuel", cap: "11 - 13" },
        { dia: "10 - Abr", livro: "1 Samuel", cap: "14 - 15" },
        { dia: "11 - Abr", livro: "1 Samuel", cap: "16 - 17" },
        { dia: "12 - Abr", livro: "Salmos", cap: "19 - 22 - 23" },
        { dia: "13 - Abr", livro: "1 Samuel", cap: "18 - 20" },
        { dia: "14 - Abr", livro: "Salmos", cap: "59 - 56 - 34" },
        { dia: "15 - Abr", livro: "1 Samuel", cap: "21 - 24" },
        { dia: "16 - Abr", livro: "Salmos", cap: "52 - 57 - 142" },
        { dia: "17 - Abr", livro: "1 Samuel", cap: "28 - 31" },
        { dia: "18 - Abr", livro: "Salmos", cap: "17 - 35 - 54 - 63" },
        { dia: "19 - Abr", livro: "1 Samuel", cap: "28 - 31" },
        { dia: "20 - Abr", livro: "2 Samuel", cap: "1 - 3" },
        { dia: "21 - Abr", livro: "2 Samuel", cap: "4 - 7" },
        { dia: "22 - Abr", livro: "Salmos", cap: "18" },
        { dia: "23 - Abr", livro: "2 Samuel", cap: "8 - 10" },
        { dia: "24 - Abr", livro: "Salmos", cap: "51" },
        { dia: "25 - Abr", livro: "2 Samuel", cap: "11 - 13" },
        { dia: "26 - Abr", livro: "Salmos", cap: "32 - 86 - 122" },
        { dia: "27 - Abr", livro: "2 Samuel", cap: "14 - 15" },
        { dia: "28 - Abr", livro: "Salmos", cap: "3 - 4 - 12 - 13" },
        { dia: "29 - Abr", livro: "Salmos", cap: "28 - 55" },
        { dia: "30 - Abr", livro: "2 Samuel", cap: "16 - 18" },
    ],

    "Maio": [
        { dia: "01 - Mai", livro: "Salmos", cap: "26 - 40 - 58" },
        { dia: "02 - Mai", livro: "Salmos", cap: "61 - 62 - 64 - 67" },
        { dia: "03 - Mai", livro: "2 Samuel", cap: "19 - 21" },
        { dia: "04 - Mai", livro: "Salmos", cap: "5 - 38 - 41 - 42" },
        { dia: "05 - Mai", livro: "2 Samuel", cap: "22 - 24" },
        { dia: "06 - Mai", livro: "Salmos", cap: "1 - 2 - 15 " },
        { dia: "07 - Mai", livro: "Salmos", cap: "23 - 25" },
        { dia: "08 - Mai", livro: "1 Reis", cap: "1 - 2" },
        { dia: "09 - Mai", livro: "1 Reis", cap: "3 - 5" },
        { dia: "10 - Mai", livro: "2 Crônicas", cap: "1 - 2" },
        { dia: "11 - Mai", livro: "1 Reis", cap: "6 - 7" },
        { dia: "12 - Mai", livro: "2 Crônicas", cap: "3 - 5" },
        { dia: "13 - Mai", livro: "1 Reis", cap: "8 - 9" },
        { dia: "14 - Mai", livro: "2 Crônicas", cap: "6 - 7" },
        { dia: "15 - Mai", livro: "1 Reis", cap: "10 - 11" },
        { dia: "16 - Mai", livro: "2 Crônicas", cap: "8 - 9" },
        { dia: "17 - Mai", livro: "Provérbios", cap: "1 - 4" },
        { dia: "18 - Mai", livro: "Provérbios", cap: "5 - 8" },
        { dia: "19 - Mai", livro: "Provérbios", cap: "9 - 13" },
        { dia: "20 - Mai", livro: "Provérbios", cap: "14 - 17" },
        { dia: "21 - Mai", livro: "Provérbios", cap: "18 - 21" },
        { dia: "22 - Mai", livro: "Provérbios", cap: "22 - 24" },
        { dia: "23 - Mai", livro: "1 Reis", cap: "12 - 14" },
        { dia: "24 - Mai", livro: "2 Crônicas", cap: "10 - 12" },
        { dia: "25 - Mai", livro: "1 Reis", cap: "15 - 16" },
        { dia: "26 - Mai", livro: "2 Crônicas", cap: "13 - 16" },
        { dia: "27 - Mai", livro: "1 Reis", cap: "17 - 19" },
        { dia: "28 - Mai", livro: "1 Reis", cap: "20 - 22" },
        { dia: "29 - Mai", livro: "2 Reis", cap: "1 - 3" },
        { dia: "30 - Mai", livro: "2 Reis", cap: "4 - 5" },
        { dia: "31 - Mai", livro: "2 Reis", cap: "6 - 8" },
    ],

    "Junho": [
        { dia: "01 - Jun", livro: "2 Crônicas", cap: "17 - 18" },
        { dia: "02 - Jun", livro: "2 Crônicas", cap: "19 - 20" },
        { dia: "03 - Jun", livro: "2 Reis", cap: "9 - 11" },
        { dia: "04 - Jun", livro: "2 Crônicas", cap: "21 - 22" },
        { dia: "05 - Jun", livro: "2 Reis", cap: "12 - 13" },
        { dia: "06 - Jun", livro: "2 Crônicas", cap: "23 - 24" },
        { dia: "07 - Jun", livro: "2 Reis", cap: "14" },
        { dia: "08 - Jun", livro: "2 Crônicas", cap: "25" },
        { dia: "09 - Jun", livro: "Jonas", cap: "1 - 4" },
        { dia: "10 - Jun", livro: "2 Reis", cap: "15" },
        { dia: "11 - Jun", livro: "2 Crônicas", cap: "26" },
        { dia: "12 - Jun", livro: "Isaías", cap: "1 - 4" },
        { dia: "13 - Jun", livro: "Isaías", cap: "5 - 8" },
        { dia: "14 - Jun", livro: "2 Crônicas", cap: "24 - 28" },
        { dia: "15 - Jun", livro: "Isaías", cap: "9 - 12" },
        { dia: "16 - Jun", livro: "2 Reis", cap: "16 - 17" },
        { dia: "17 - Jun", livro: "Oséias", cap: "1 - 4" },
        { dia: "18 - Jun", livro: "Oséias", cap: "5 - 9" },
        { dia: "19 - Jun", livro: "Oséias", cap: "10 - 14" },
        { dia: "20 - Jun", livro: "Isaías", cap: "13 - 17" },
        { dia: "21 - Jun", livro: "Isaías", cap: "18 - 22" },
        { dia: "22 - Jun", livro: "Isaías", cap: "23 - 27" },
        { dia: "23 - Jun", livro: "2 Reis", cap: "18" },
        { dia: "24 - Jun", livro: "2 Crônicas", cap: "29 - 31" },
        { dia: "25 - Jun", livro: "Isaías", cap: "28 - 30" },
        { dia: "26 - Jun", livro: "Isaías", cap: "31 - 33" },
        { dia: "27 - Jun", livro: "Isaías", cap: "34 - 36" },
        { dia: "28 - Jun", livro: "Isaías", cap: "37 - 39" },
        { dia: "29 - Jun", livro: "Miquéias", cap: "1 - 4" },
        { dia: "30 - Jun", livro: "Miquéias", cap: "5 - 7" },
    ],

    "Julho": [
        { dia: "01 - Jul", livro: "2 Crônicas", cap: "32" },
        { dia: "02 - Jul", livro: "2 Reis", cap: "19 - 21" },
        { dia: "03 - Jul", livro: "2 Crônicas", cap: "33" },
        { dia: "04 - Jul", livro: "Naum", cap: "1 - 3" },
        { dia: "05 - Jul", livro: "2 Reis", cap: "22 - 23" },
        { dia: "06 - Jul", livro: "2 Crônicas", cap: "34 - 35" },
        { dia: "07 - Jul", livro: "Sofonias", cap: "1 - 3" },
        { dia: "08 - Jul", livro: "Jeremias", cap: "1 - 3" },
        { dia: "09 - Jul", livro: "Jeremias", cap: "4 - 6" },
        { dia: "10 - Jul", livro: "Jeremias", cap: "7 - 9" },
        { dia: "11 - Jul", livro: "Jeremias", cap: "10 - 13" },
        { dia: "12 - Jul", livro: "Jeremias", cap: "14 - 17" },
        { dia: "13 - Jul", livro: "Jeremias", cap: "18 - 22" },
        { dia: "14 - Jul", livro: "Jeremias", cap: "23 - 25" },
        { dia: "15 - Jul", livro: "Jeremias", cap: "26 - 29" },
        { dia: "16 - Jul", livro: "Jeremias", cap: "30 - 31" },
        { dia: "17 - Jul", livro: "Jeremias", cap: "32 - 34" },
        { dia: "18 - Jul", livro: "Jeremias", cap: "35 - 37" },
        { dia: "19 - Jul", livro: "Jeremias", cap: "38 - 40" },
        { dia: "20 - Jul", livro: "Salmos", cap: "74 - 79" },
        { dia: "21 - Jul", livro: "2 Reis", cap: "24 - 25" },
        { dia: "22 - Jul", livro: "2 Crônicas", cap: "36" },
        { dia: "23 - Jul", livro: "Lamentações", cap: "1 - 2" },
        { dia: "24 - Jul", livro: "Lamentações", cap: "3 - 5" },
        { dia: "25 - Jul", livro: "Ezequiel", cap: "1 - 4" },
        { dia: "26 - Jul", livro: "Ezequiel", cap: "5 - 8" },
        { dia: "27 - Jul", livro: "Ezequiel", cap: "9 - 12" },
        { dia: "28 - Jul", livro: "Ezequiel", cap: "13 - 15" },
        { dia: "29 - Jul", livro: "Ezequiel", cap: "16 - 17" },
        { dia: "30 - Jul", livro: "Ezequiel", cap: "18 - 20" },
        { dia: "31 - Jul", livro: "Ezequiel", cap: "21 - 22" },
    ],

    "Agosto": [
        { dia: "01 - Ago", livro: "Ezequiel", cap: "23 - 24" },
        { dia: "02 - Ago", livro: "Ezequiel", cap: "25 - 27" },
        { dia: "03 - Ago", livro: "Ezequiel", cap: "28 - 30" },
        { dia: "04 - Ago", livro: "Ezequiel", cap: "31 - 33" },
        { dia: "05 - Ago", livro: "Ezequiel", cap: "34 - 36" },
        { dia: "06 - Ago", livro: "Ezequiel", cap: "37 - 39" },
        { dia: "07 - Ago", livro: "Ezequiel", cap: "40 - 41" },
        { dia: "08 - Ago", livro: "Ezequiel", cap: "42 - 44" },
        { dia: "09 - Ago", livro: "Ezequiel", cap: "45 - 46" },
        { dia: "10 - Ago", livro: "Ezequiel", cap: "47 - 48" },
        { dia: "11 - Ago", livro: "Daniel", cap: "1 - 3" },
        { dia: "12 - Ago", livro: "Daniel", cap: "4 - 5" },
        { dia: "13 - Ago", livro: "Daniel", cap: "6 - 7" },
        { dia: "14 - Ago", livro: "Daniel", cap: "8 - 10" },
        { dia: "15 - Ago", livro: "Daniel", cap: "11 - 12" },
        { dia: "16 - Ago", livro: "Esdras", cap: "1 - 2" },
        { dia: "17 - Ago", livro: "Esdras", cap: "3 - 5" },
        { dia: "18 - Ago", livro: "Esdras", cap: "6 - 7" },
        { dia: "19 - Ago", livro: "Esdras", cap: "8 - 10" },
        { dia: "20 - Ago", livro: "Neemias", cap: "1 - 3" },
        { dia: "21 - Ago", livro: "Neemias", cap: "4 - 6" },
        { dia: "22 - Ago", livro: "Neemias", cap: "7 - 8" },
        { dia: "23 - Ago", livro: "Neemias", cap: "9 - 10" },
        { dia: "24 - Ago", livro: "Neemias", cap: "11 - 12" },
        { dia: "25 - Ago", livro: "Neemias", cap: "13" },
        { dia: "26 - Ago", livro: "Ester", cap: "1 - 5" },
        { dia: "27 - Ago", livro: "Ester", cap: "6 - 10" },
        { dia: "28 - Ago", livro: "Ageu", cap: "1 - 2" },
        { dia: "29 - Ago", livro: "Zacarias", cap: "1 - 4" },
        { dia: "30 - Ago", livro: "Zacarias", cap: "5 - 8" },
        { dia: "31 - Ago", livro: "Zacarias", cap: "9 - 11" },
    ],

    "Setembro": [
        { dia: "01 - Set", livro: "Zacarias", cap: "12 - 14" },
        { dia: "02 - Set", livro: "Malaquias", cap: "1 - 4" },
        { dia: "03 - Set", livro: "Mateus", cap: "1 - 4" },
        { dia: "04 - Set", livro: "Mateus", cap: "5 - 7" },
        { dia: "05 - Set", livro: "Mateus", cap: "8 - 10" },
        { dia: "06 - Set", livro: "Mateus", cap: "11 - 13" },
        { dia: "07 - Set", livro: "Mateus", cap: "14 - 17" },
        { dia: "08 - Set", livro: "Mateus", cap: "18 - 20" },
        { dia: "09 - Set", livro: "Mateus", cap: "21 - 22" },
        { dia: "10 - Set", livro: "Mateus", cap: "23 - 25" },
        { dia: "11 - Set", livro: "Mateus", cap: "26 - 28" },
        { dia: "12 - Set", livro: "Marcos", cap: "1 - 3" },
        { dia: "13 - Set", livro: "Marcos", cap: "4 - 6" },
        { dia: "14 - Set", livro: "Marcos", cap: "7 - 9" },
        { dia: "15 - Set", livro: "Marcos", cap: "10 - 12" },
        { dia: "16 - Set", livro: "Marcos", cap: "13 - 14" },
        { dia: "17 - Set", livro: "Marcos", cap: "15 - 16" },
        { dia: "18 - Set", livro: "Lucas", cap: "1 - 2" },
        { dia: "19 - Set", livro: "Lucas", cap: "3 - 4" },
        { dia: "20 - Set", livro: "Lucas", cap: "5 - 7" },
        { dia: "21 - Set", livro: "Lucas", cap: "8 - 9" },
        { dia: "22 - Set", livro: "Lucas", cap: "10 - 12" },
        { dia: "23 - Set", livro: "Lucas", cap: "13 - 15" },
        { dia: "24 - Set", livro: "Lucas", cap: "16 - 18" },
        { dia: "25 - Set", livro: "Lucas", cap: "19 - 20" },
        { dia: "26 - Set", livro: "Lucas", cap: "21 -22" },
        { dia: "27 - Set", livro: "Lucas", cap: "23 - 24" },
        { dia: "28 - Set", livro: "João", cap: "1 - 3" },
        { dia: "29 - Set", livro: "João", cap: "4 - 6" },
        { dia: "30 - Set", livro: "João", cap: "7 - 8" },
    ],

    "Outubro": [
        { dia: "01 - Out", livro: "João", cap: "9 - 10" },
        { dia: "02 - Out", livro: "João", cap: "11 - 12" },
        { dia: "03 - Out", livro: "João", cap: "13 - 15" },
        { dia: "04 - Out", livro: "João", cap: "16 - 18" },
        { dia: "05 - Out", livro: "João", cap: "19 - 21" },
        { dia: "06 - Out", livro: "Atos", cap: "1 - 3" },
        { dia: "07 - Out", livro: "Atos", cap: "4 - 6" },
        { dia: "08 - Out", livro: "Atos", cap: "7 - 8" },
        { dia: "09 - Out", livro: "Atos", cap: "9 - 10" },
        { dia: "10 - Out", livro: "Atos", cap: "11 - 12" },
        { dia: "11 - Out", livro: "Atos", cap: "13 - 14" },
        { dia: "12 - Out", livro: "Atos", cap: "15 - 16" },
        { dia: "13 - Out", livro: "Atos", cap: "17 - 18" },
        { dia: "14 - Out", livro: "Atos", cap: "19 - 20" },
        { dia: "15 - Out", livro: "Atos", cap: "21 - 23" },
        { dia: "16 - Out", livro: "Atos", cap: "24 - 26" },
        { dia: "17 - Out", livro: "Atos", cap: "27 - 28" },
        { dia: "18 - Out", livro: "Tiago", cap: "1 - 5" },
        { dia: "19 - Out", livro: "Gálatas", cap: "1 - 3" },
        { dia: "20 - Out", livro: "Gálatas", cap: "4 - 6" },
        { dia: "21 - Out", livro: "1 Tessalonicenses", cap: "1 - 5" },
        { dia: "22 - Out", livro: "2 Tessalonicenses", cap: "1 - 3" },
        { dia: "23 - Out", livro: "1 Coríntios", cap: "1 - 4" },
        { dia: "24 - Out", livro: "1 Coríntios", cap: "5 - 8" },
        { dia: "25 - Out", livro: "1 Coríntios", cap: "9 - 11" },
        { dia: "26 - Out", livro: "1 Coríntios", cap: "12 - 14" },
        { dia: "27 - Out", livro: "1 Coríntios", cap: "15 - 16" },
        { dia: "28 - Out", livro: "2 Coríntios", cap: "1 - 4" },
        { dia: "29 - Out", livro: "2 Coríntios", cap: "5 - 9" },
        { dia: "30 - Out", livro: "2 Coríntios", cap: "10 - 13" },
        { dia: "31 - Out", livro: "Romanos", cap: "1 - 2" },
    ],
    "Novembro": [
        { dia: "01 - Nov", livro: "Romanos", cap: "4 - 6" },
        { dia: "02 - Nov", livro: "Romanos", cap: "7 - 9" },
        { dia: "03 - Nov", livro: "Romanos", cap: "10 - 12" },
        { dia: "04 - Nov", livro: "Romanos", cap: "13 - 16" },
        { dia: "05 - Nov", livro: "Efésios", cap: "1 - 3" },
        { dia: "06 - Nov", livro: "Efésios", cap: "4 - 6" },
        { dia: "07 - Nov", livro: "Filipenses", cap: "1 - 4" },
        { dia: "08 - Nov", livro: "Colossenses", cap: "1 - 4" },
        { dia: "09 - Nov", livro: "1 Timóteo", cap: "1 - 3" },
        { dia: "10 - Nov", livro: "1 Timóteo", cap: "4 - 6" },
        { dia: "11 - Nov", livro: "Tito", cap: "1 - 3" },
        { dia: "12 - Nov", livro: "2 Timóteo", cap: "1 - 4" },
        { dia: "13 - Nov", livro: "Filemom e Hebreus", cap: "1" },
        { dia: "14 - Nov", livro: "Hebreus", cap: "2 - 4" },
        { dia: "15 - Nov", livro: "Hebreus", cap: "5 - 8" },
        { dia: "16 - Nov", livro: "Hebreus", cap: "9 - 10" },
        { dia: "17 - Nov", livro: "Hebreus", cap: "11 - 13" },
        { dia: "18 - Nov", livro: "1 Pedro", cap: "1 - 5" },
        { dia: "19 - Nov", livro: "2 Pedro", cap: "1 - 3" },
        { dia: "20 - Nov", livro: "1 João", cap: "1 - 3" },
        { dia: "21 - Nov", livro: "1 João", cap: "4 - 5" },
        { dia: "22 - Nov", livro: "2 João e 3 João", cap: "1" },
        { dia: "23 - Nov", livro: "Judas", cap: "1" },
        { dia: "24 - Nov", livro: "Apocalipse", cap: "1 - 3" },
        { dia: "25 - Nov", livro: "Apocalipse", cap: "4 - 6" },
        { dia: "26 - Nov", livro: "Apocalipse", cap: "7 - 9" },
        { dia: "27 - Nov", livro: "Apocalipse", cap: "10 - 12" },
        { dia: "28 - Nov", livro: "Apocalipse", cap: "13 - 15" },
        { dia: "29 - Nov", livro: "Apocalipse", cap: "16 - 18" },
        { dia: "30 - Nov", livro: "Apocalipse", cap: "19 - 20" },
    ],

    "Dezembro": [
        { dia: "01 - Dez", livro: "Apocalipse", cap: "21 - 22" },
        { dia: "02 - Dez", livro: "Salmos", cap: "1 - 3" },
        { dia: "03 - Dez", livro: "Salmos", cap: "4 - 6" },
        { dia: "04 - Dez", livro: "Salmos", cap: "7 - 9" },
        { dia: "05 - Dez", livro: "Salmos", cap: "10 - 12" },
        { dia: "06 - Dez", livro: "Salmos", cap: "13 - 15" },
        { dia: "07 - Dez", livro: "Salmos", cap: "16 - 18" },
        { dia: "08 - Dez", livro: "Salmos", cap: "19 - 21" },
        { dia: "09 - Dez", livro: "Salmos", cap: "22 - 24" },
        { dia: "10 - Dez", livro: "Salmos", cap: "25 - 27" },
        { dia: "11 - Dez", livro: "Salmos", cap: "28 - 30" },
        { dia: "12 - Dez", livro: "Salmos", cap: "31 - 33" },
        { dia: "13 - Dez", livro: "Salmos", cap: "34 - 36" },
        { dia: "14 - Dez", livro: "Salmos", cap: "37 -29" },
        { dia: "15 - Dez", livro: "Salmos", cap: "40 - 42" },
        { dia: "16 - Dez", livro: "Salmos", cap: "43 - 45" },
        { dia: "17 - Dez", livro: "Salmos", cap: "46 - 48" },
        { dia: "18 - Dez", livro: "Salmos", cap: "49 - 50" },
        { dia: "19 - Dez", livro: "Salmos", cap: "55 - 57" },
        { dia: "21 - Dez", livro: "Salmos", cap: "58 - 60" },
        { dia: "22 - Dez", livro: "Salmos", cap: "61 - 64" },
        { dia: "23 - Dez", livro: "Salmos", cap: "65 - 67" },
        { dia: "24 - Dez", livro: "Salmos", cap: "68 - 69" },
        { dia: "25 - Dez", livro: "Salmos", cap: "70 - 72" },
        { dia: "26 - Dez", livro: "Salmos", cap: "73 - 75" },
        { dia: "27 - Dez", livro: "Salmos", cap: "76 - 77" },
        { dia: "28 - Dez", livro: "Salmos", cap: "78" },
        { dia: "29 - Dez", livro: "Salmos", cap: "79 - 81" },
        { dia: "30 - Dez", livro: "Salmos", cap: "82 - 84" },
        { dia: "31 - Dez", livro: "Salmos", cap: "85 - 89" },
    ],
};


meses.forEach(mesDiv => {

    const nomeMes = mesDiv.querySelector(".mes-btn").innerText.trim();
    const lista = mesDiv.querySelector(".dias-lista");
    const btnMarcarTudo = lista ? lista.querySelector(".btn-marcar-tudo") : null;

    if (!plano2026[nomeMes]) {
        if (lista) lista.innerHTML = "<p>Sem plano cadastrado.</p>";
        return;
    }

    // Cabeçalho
    let html = `
    <div class="linha-cabecalho">
        <span></span>
        <span>Dia</span>
        <span>Livro</span>
        <span>Cap</span>
    </div>
    `;

    plano2026[nomeMes].forEach((item, idx) => {
        html += `
            <div class="linha" data-index="${idx}">
                <input type="checkbox" class="dia-check" id="chk-${nomeMes}-${idx}">
                <span class="dia">${item.dia}</span>
                <span class="livro">${item.livro}</span>
                <span class="cap">${item.cap}</span>
            </div>
        `;
    });

    if (lista) lista.insertAdjacentHTML("beforeend", html);
    else return;

    const checks = lista.querySelectorAll(".dia-check");
    const linhas = lista.querySelectorAll(".linha");
    const botaoMes = mesDiv.querySelector(".mes-btn");

    const progresso = JSON.parse(localStorage.getItem("plano2026-" + nomeMes)) || {};

    checks.forEach((check, idx) => {
        if (progresso[idx]) {
            check.checked = true;
            linhas[idx].classList.add("marked");
        }
    });

    checks.forEach((check, idx) => {
        check.addEventListener("change", () => {

            salvarCheckbox(nomeMes, idx, check.checked);

            if (check.checked) linhas[idx].classList.add("marked");
            else linhas[idx].classList.remove("marked");

            atualizarStatusMes();
        });
    });

    function salvarCheckbox(mes, index, valor) {
        const chave = "plano2026-" + mes;
        const salvo = JSON.parse(localStorage.getItem(chave)) || {};
        salvo[index] = valor;
        localStorage.setItem(chave, JSON.stringify(salvo));
    }

    if (btnMarcarTudo) {
        btnMarcarTudo.addEventListener("click", () => {

            const tudoMarcado = [...checks].every(ch => ch.checked);

            if (!tudoMarcado) {
                checks.forEach((ch, idx) => {
                    ch.checked = true;
                    linhas[idx].classList.add("marked");
                    salvarCheckbox(nomeMes, idx, true);
                });
            } else {
                checks.forEach((ch, idx) => {
                    ch.checked = false;
                    linhas[idx].classList.remove("marked");
                    salvarCheckbox(nomeMes, idx, false);
                });
            }

            atualizarStatusMes();
        });
    }

    function atualizarStatusMes() {
        const tudoMarcado = [...checks].every(ch => ch.checked);
        botaoMes.classList.toggle("all-marked", tudoMarcado);
    }

});


const menuBtn = document.getElementById("menu-btn");
const menuMobile = document.getElementById("menu-mobile");

if (menuBtn && menuMobile) {
    menuBtn.addEventListener("click", () => {
        menuMobile.classList.toggle("open");
    });

    document.querySelectorAll(".menu-mobile a").forEach(link => {
        link.addEventListener("click", () => {
            menuMobile.classList.remove("open");
        });
    });
}


function iniciarSliders() {
    const sliders = document.querySelectorAll(".culto-slider");

    sliders.forEach((slider, indexGlobal) => {
        const imagens = slider.querySelectorAll("img");
        let index = 0;

        const delay = indexGlobal * 2000;

        setTimeout(() => {
            setInterval(() => {
                imagens[index].classList.remove("active");
                index = (index + 1) % imagens.length;
                imagens[index].classList.add("active");
            }, 4000);
        }, delay);
    });
}

iniciarSliders();

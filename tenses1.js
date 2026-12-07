/* Zamonlar (1/2). Maydonlar: t nom, u o'zbekcha nom, about izoh, form [[tur, formula]], use qachon, sig signal so'zlar, ex [[en, uz]] misollar,
   q mashqlar [o'zbekcha gap, to'g'ri javob(lar), xato turi teglari, so'z yordami].
   Javob belgilari: (a|b) variantlar, [x] ixtiyoriy so'z. Teglar: s aux neg q verb order */
window.TENSES = window.TENSES || {};
TENSES.ps = {
  t: "Present Simple", u: "Hozirgi oddiy zamon",
  about: ["Odatlar, doimiy holatlar va umumiy haqiqatlar haqida gapirganda ishlatiladi.", "Fe'l oddiy shaklda (V1) turadi. Faqat he, she, it bilan fe'lga -s yoki -es qo'shiladi."],
  form: [["Darak gap", "I / you / we / they + V1\nhe / she / it + V1 + s (es)"], ["Inkor gap", "I / you / we / they + do not (don't) + V1\nhe / she / it + does not (doesn't) + V1"], ["So'roq gap", "Do + I / you / we / they + V1 ?\nDoes + he / she / it + V1 ?"]],
  use: ["Har kungi odatlar: I read every day.", "Doimiy holat: She lives in Tashkent.", "Umumiy haqiqat: The sun rises in the east."],
  sig: "every day, always, usually, often, sometimes, never",
  ex: [["I work every day.", "Men har kuni ishlayman."], ["She drinks tea in the morning.", "U ertalab choy ichadi."], ["They do not live in Tashkent.", "Ular Toshkentda yashamaydi."], ["Does he speak English?", "U inglizcha gapiradimi?"], ["The sun rises in the east.", "Quyosh sharqdan chiqadi."]],
  q: [
    ["Men har kuni inglizcha o'qiyman.", ["I read English every day", "Every day I read English"], "verb", "read / English / every day"],
    ["U maktabga boradi.", ["(He|She) goes to school"], "s", "he yoki she / go / school"],
    ["Biz choy ichamiz.", ["We drink tea"], "verb", "drink / tea"],
    ["U ertalab sut ichadi.", ["(He|She) drinks milk in the morning", "In the morning (he|she) drinks milk"], "s", "he yoki she / drink / milk / in the morning"],
    ["Men bu so'zni bilmayman.", ["I do not know this word"], "neg,aux", "know / this word"],
    ["U kofe yoqtirmaydi.", ["(He|She) does not like coffee"], "neg,aux,s", "he yoki she / like / coffee"],
    ["Sen inglizcha gapirasanmi?", ["Do you speak English"], "q,aux", "speak / English"],
    ["U Toshkentda yashaydimi?", ["Does (he|she) live in Tashkent"], "q,aux,s", "he yoki she / live / Tashkent"]
  ]
};
TENSES.pas = {
  t: "Past Simple", u: "O'tgan oddiy zamon",
  about: ["O'tgan zamonda boshlanib, tugagan harakat haqida gapirganda ishlatiladi.", "To'g'ri fe'llarga -ed qo'shiladi (work → worked). Noto'g'ri fe'llar o'zgacha shaklga ega (go → went, buy → bought, eat → ate)."],
  form: [["Darak gap", "S + V2 (worked, went, bought)"], ["Inkor gap", "S + did not (didn't) + V1"], ["So'roq gap", "Did + S + V1 ?"]],
  use: ["O'tgan paytdagi tugagan harakat: I worked yesterday.", "Ketma-ket o'tgan voqealar: He came, sat and ate.", "Eslatma: did not / Did dan keyin fe'l V1 holatda qoladi."],
  sig: "yesterday, last week, ago, in 2020, then",
  ex: [["I worked yesterday.", "Men kecha ishladim."], ["She went to school.", "U maktabga bordi."], ["They did not see the film.", "Ular filmni ko'rmadi."], ["Did you eat breakfast?", "Nonushta qildingizmi?"], ["We bought bread yesterday.", "Biz kecha non sotib oldik."]],
  q: [
    ["Men kecha ishladim.", ["I worked [yesterday]", "Yesterday I worked"], "verb", "work / yesterday"],
    ["U kecha maktabga bordi.", ["(He|She) went to school [yesterday]", "Yesterday (he|she) went to school"], "verb", "he yoki she / go / school"],
    ["Biz non sotib oldik.", ["We bought [the] bread"], "verb", "buy / bread (noto'g'ri fe'l)"],
    ["Ular televizor ko'rishdi.", ["They watched (TV|television)"], "verb", "watch / TV"],
    ["Men bu kitobni o'qimadim.", ["I did not read this book"], "neg,aux", "read / this book"],
    ["U kecha ishlamadi.", ["(He|She) did not work [yesterday]", "Yesterday (he|she) did not work"], "neg,aux", "he yoki she / work"],
    ["Sen kecha kofe ichdingmi?", ["Did you drink coffee [yesterday]", "Yesterday did you drink coffee"], "q,aux", "drink / coffee"],
    ["U choy ichdimi?", ["Did (he|she) drink tea"], "q,aux", "he yoki she / drink / tea"],
    ["Men kecha uyda edim.", ["I was at home [yesterday]", "Yesterday I was at home"], "aux,verb", "be (was) / at home"]
  ]
};
TENSES.fs = {
  t: "Future Simple", u: "Kelasi oddiy zamon",
  about: ["Kelajakda bo'ladigan harakat, qaror, va'da yoki taxmin haqida gapirganda ishlatiladi.", "Hamma shaxslar uchun will + V1 ishlatiladi. will dan keyin fe'l oddiy shaklda turadi."],
  form: [["Darak gap", "S + will + V1"], ["Inkor gap", "S + will not (won't) + V1"], ["So'roq gap", "Will + S + V1 ?"]],
  use: ["Kelajakdagi harakat: I will call you tomorrow.", "Va'da: I will help you.", "Taxmin: It will rain tomorrow."],
  sig: "tomorrow, next week, soon, in 2030, tonight",
  ex: [["I will call you tomorrow.", "Men sizga ertaga qo'ng'iroq qilaman."], ["She will not come.", "U kelmaydi."], ["Will it rain tomorrow?", "Ertaga yomg'ir yog'adimi?"], ["We will help you.", "Biz sizga yordam beramiz."], ["They will go to Tashkent next week.", "Ular kelasi hafta Toshkentga boradi."]],
  q: [
    ["Men ertaga ishlayman.", ["I will work [tomorrow]", "Tomorrow I will work"], "aux", "work / tomorrow"],
    ["U ertaga bizga keladi.", ["(He|She) will come to us [tomorrow]", "(He|She) will visit us [tomorrow]", "Tomorrow (he|she) will come to us"], "aux", "he yoki she / come / us"],
    ["Biz sizga yordam beramiz.", ["We will help you"], "aux", "help / you"],
    ["Ular kelasi hafta Toshkentga boradi.", ["They will go to Tashkent [next week]", "Next week they will go to Tashkent"], "aux", "go / Tashkent / next week"],
    ["Men ertaga kelmayman.", ["I will not come [tomorrow]", "Tomorrow I will not come"], "neg,aux", "come / tomorrow"],
    ["U sizga qo'ng'iroq qilmaydi.", ["(He|She) will not call you"], "neg,aux", "he yoki she / call / you"],
    ["Ertaga yomg'ir yog'adimi?", ["Will it rain [tomorrow]", "Will it rain tomorrow"], "q,aux", "rain / tomorrow"],
    ["Sen menga yordam berasanmi?", ["Will you help me"], "q,aux", "help / me"]
  ]
};
TENSES.pc = {
  t: "Present Continuous", u: "Hozirgi davomli zamon",
  about: ["Aynan hozir bo'layotgan harakat haqida gapirganda ishlatiladi.", "Fe'l -ing shaklida keladi, oldidan am / is / are qo'yiladi."],
  form: [["Darak gap", "I + am + V-ing\nhe / she / it + is + V-ing\nyou / we / they + are + V-ing"], ["Inkor gap", "am / is / are + not + V-ing"], ["So'roq gap", "Am / Is / Are + S + V-ing ?"]],
  use: ["Hozir bo'layotgan harakat: I am reading now.", "Bugungi kunlarda davom etayotgan ish: She is learning English.", "Yaqin rejalashtirilgan kelajak: We are going to Tashkent tomorrow."],
  sig: "now, at the moment, today, look!, listen!",
  ex: [["I am reading a book now.", "Men hozir kitob o'qiyapman."], ["She is cooking dinner.", "U kechki ovqat pishiryapti."], ["They are playing football.", "Ular futbol o'ynayapti."], ["Is he sleeping?", "U uxlayaptimi?"], ["We are not watching TV.", "Biz televizor ko'rmayapmiz."]],
  q: [
    ["Men hozir kitob o'qiyapman.", ["[Now] I am reading (a|the) book [now]"], "aux,verb", "read / book / now"],
    ["U hozir choy ichyapti.", ["[Now] (he|she) is drinking tea [now]"], "aux,verb", "he yoki she / drink / tea"],
    ["Biz hozir ishlayapmiz.", ["[Now] we are working [now]"], "aux,verb", "work / now"],
    ["Ular hozir yozyapti.", ["[Now] they are writing [now]"], "aux,verb", "write (e tushadi) / now"],
    ["U hozir uxlamayapti.", ["[Now] (he|she) is not sleeping [now]"], "neg,aux", "he yoki she / sleep"],
    ["Men hozir televizor ko'rmayapman.", ["[Now] I am not watching (TV|television) [now]"], "neg,aux", "watch / TV"],
    ["Sen hozir ovqat yeyapsanmi?", ["Are you eating [food] [now]"], "q,aux", "eat / food"],
    ["U hozir gapiryaptimi?", ["Is (he|she) speaking [now]"], "q,aux", "he yoki she / speak"]
  ]
};
TENSES.pac = {
  t: "Past Continuous", u: "O'tgan davomli zamon",
  about: ["O'tgan zamonda ma'lum paytda davom etayotgan harakat haqida gapirganda ishlatiladi.", "was / were + V-ing. Ko'pincha when (qachon) va while (-gan paytda) bilan keladi."],
  form: [["Darak gap", "I / he / she / it + was + V-ing\nyou / we / they + were + V-ing"], ["Inkor gap", "was / were + not + V-ing"], ["So'roq gap", "Was / Were + S + V-ing ?"]],
  use: ["O'tgan paytning aniq onida: I was sleeping at 10.", "Ikki harakat bir vaqtda: While I was cooking, he was reading.", "Davom etayotgan harakatga boshqasi xalaqit berdi: I was walking when it started to rain."],
  sig: "at 10 o'clock yesterday, while, when, all day yesterday",
  ex: [["I was sleeping at 10 o'clock.", "Men soat 10 da uxlayotgan edim."], ["They were playing football when it started to rain.", "Yomg'ir boshlanganda ular futbol o'ynayotgan edi."], ["What were you doing?", "Nima qilayotgan eding?"], ["While she was cooking, he was reading.", "U ovqat pishirayotganda, u kitob o'qiyotgan edi."]],
  q: [
    ["Men soat 10 da uxlayotgan edim.", ["I was sleeping at (10|ten) [o'clock]", "At (10|ten) [o'clock] I was sleeping"], "aux,verb", "sleep / at 10"],
    ["U kitob o'qiyotgan edi.", ["(He|She) was reading (a|the) book"], "aux,verb", "he yoki she / read / book"],
    ["Biz televizor ko'rayotgan edik.", ["We were watching (TV|television)"], "aux,verb", "watch / TV"],
    ["Ular ishlayotgan edi.", ["They were working"], "aux,verb", "work"],
    ["Men kitob o'qimayotgan edim.", ["I was not reading [a book]"], "neg,aux", "read / book"],
    ["U uxlamayotgan edi.", ["(He|She) was not sleeping"], "neg,aux", "he yoki she / sleep"],
    ["Sen nima qilayotgan eding?", ["What were you doing"], "q,aux,order", "what / do"],
    ["U ovqat yeyotgan edimi?", ["Was (he|she) eating [food]"], "q,aux", "he yoki she / eat"],
    ["Men ovqat pishirayotganimda, u kitob o'qiyotgan edi.", ["While I was cooking, (he|she) was reading [a book]", "(He|She) was reading [a book] while I was cooking"], "aux,verb", "while / cook / read"]
  ]
};
TENSES.fc = {
  t: "Future Continuous", u: "Kelasi davomli zamon",
  about: ["Kelajakda ma'lum paytda davom etayotgan bo'ladigan harakat haqida gapirganda ishlatiladi.", "will be + V-ing. Hamma shaxslar uchun bir xil."],
  form: [["Darak gap", "S + will be + V-ing"], ["Inkor gap", "S + will not (won't) be + V-ing"], ["So'roq gap", "Will + S + be + V-ing ?"]],
  use: ["Kelajakdagi aniq paytda davom etayotgan harakat: At 8 tomorrow I will be working.", "Kelajakdagi rejalar: This time next week we will be flying to London."],
  sig: "tomorrow at 8, this time next week, at 10 o'clock tonight, in the evening",
  ex: [["At 8 tomorrow I will be working.", "Ertaga soat 8 da men ishlayotgan bo'laman."], ["This time next week we will be flying to London.", "Kelasi haftada shu paytda biz Londonga uchayotgan bo'lamiz."], ["Will you be sleeping at 10?", "Soat 10 da uxlayotgan bo'lasanmi?"], ["She will not be studying tonight.", "U bugun kechqurun o'qimayotgan bo'ladi."]],
  q: [
    ["Ertaga soat 8 da men ishlayotgan bo'laman.", ["I will be working at (8|eight) [o'clock] [tomorrow]", "[Tomorrow] at (8|eight) [o'clock] I will be working"], "aux,verb", "work / at 8 / tomorrow"],
    ["U ertaga uxlayotgan bo'ladi.", ["(He|She) will be sleeping [tomorrow]", "Tomorrow (he|she) will be sleeping"], "aux,verb", "he yoki she / sleep"],
    ["Biz kechqurun televizor ko'rayotgan bo'lamiz.", ["We will be watching (TV|television) [in the evening]", "In the evening we will be watching (TV|television)"], "aux,verb", "watch / TV / in the evening"],
    ["Ular ertaga ishlayotgan bo'ladi.", ["They will be working [tomorrow]", "Tomorrow they will be working"], "aux,verb", "work / tomorrow"],
    ["Men ertaga uxlamayotgan bo'laman.", ["I will not be sleeping [tomorrow]", "Tomorrow I will not be sleeping"], "neg,aux", "sleep / tomorrow"],
    ["U ishlamayotgan bo'ladi.", ["(He|She) will not be working"], "neg,aux", "he yoki she / work"],
    ["Sen soat 10 da uxlayotgan bo'lasanmi?", ["Will you be sleeping at (10|ten) [o'clock]", "Will you be sleeping"], "q,aux,verb", "sleep / at 10"],
    ["U kelasi hafta o'qiyotgan bo'ladimi?", ["Will (he|she) be studying [next week]"], "q,aux,verb", "he yoki she / study / next week"]
  ]
};

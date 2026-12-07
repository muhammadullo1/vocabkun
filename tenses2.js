/* Zamonlar (2/2): Perfect va Perfect Continuous zamonlari */
window.TENSES = window.TENSES || {};
TENSES.pp = {
  t: "Present Perfect", u: "Hozirgi tugallangan zamon",
  about: ["Harakat o'tgan, lekin natijasi hozirga bog'liq bo'lganda yoki tajriba haqida gapirganda ishlatiladi.", "have / has + V3 (fe'lning 3-shakli). To'g'ri fe'llarda V3 = V2 (worked). Noto'g'ri fe'llarda boshqacha: go → gone, see → seen, eat → eaten, write → written."],
  form: [["Darak gap", "I / you / we / they + have + V3\nhe / she / it + has + V3"], ["Inkor gap", "have / has + not + V3"], ["So'roq gap", "Have / Has + S + V3 ?"]],
  use: ["Natijasi hozir ko'rinib turgan harakat: I have finished my work.", "Hayotdagi tajriba: Have you ever been to London?", "Hozirgacha davom etgan holat: We have lived here for five years."],
  sig: "already, yet, just, ever, never, for, since",
  ex: [["I have finished my work.", "Men ishimni tugatdim."], ["She has already eaten.", "U allaqachon ovqat yedi."], ["Have you ever been to London?", "Siz hech Londonda bo'lganmisiz?"], ["They have not seen this film.", "Ular bu filmni ko'rmagan."], ["We have lived here for five years.", "Biz bu yerda besh yildan beri yashaymiz."]],
  q: [
    ["Men ishimni tugatdim.", ["I have [already] finished [my|the] work [already]"], "aux,verb", "finish / work"],
    ["U allaqachon ovqat yedi.", ["(He|She) has [already] eaten [food] [already]"], "aux,verb,s", "he yoki she / eat (3-shakl) / already"],
    ["Biz bu filmni ko'rganmiz.", ["We have seen this film"], "aux,verb", "see (3-shakl) / this film"],
    ["Ular Toshkentga borishgan.", ["They have (gone|been) to Tashkent"], "aux,verb", "go (3-shakl) / Tashkent"],
    ["Men hali xat yozmadim.", ["I have not written (a|the) letter [yet]"], "neg,aux,verb", "write (3-shakl) / letter / yet"],
    ["U hali kelmadi.", ["(He|She) has not come [yet]"], "neg,aux,s", "he yoki she / come / yet"],
    ["Sen hech Londonda bo'lganmisan?", ["Have you ever been to London"], "q,aux,verb", "ever / be (3-shakl) / London"],
    ["U bu kitobni o'qiganmi?", ["Has (he|she) read this book"], "q,aux,s", "he yoki she / read / this book"],
    ["Biz bu yerda besh yildan beri yashaymiz.", ["We have lived here for (5|five) years"], "aux,verb", "live / here / for 5 years"]
  ]
};
TENSES.pap = {
  t: "Past Perfect", u: "O'tgan tugallangan zamon",
  about: ["O'tgan zamonda boshqa bir harakatdan oldin tugagan harakat haqida gapirganda ishlatiladi.", "had + V3. Hamma shaxslar uchun had bir xil."],
  form: [["Darak gap", "S + had + V3"], ["Inkor gap", "S + had not (hadn't) + V3"], ["So'roq gap", "Had + S + V3 ?"]],
  use: ["Ikki o'tgan voqeadan birinchisi: When I came, the lesson had started.", "Allaqachon tugagan: She had already left."],
  sig: "before, after, when, by the time, already",
  ex: [["When I arrived, the lesson had started.", "Men kelganimda, dars boshlangan edi."], ["She had already left when we came.", "Biz kelganimizda, u allaqachon ketgan edi."], ["He had not read the letter.", "U xatni o'qimagan edi."], ["Had you eaten before you went out?", "Tashqariga chiqishdan oldin ovqat yegan eding-mi?"]],
  q: [
    ["Men kelganimda dars boshlangan edi.", ["When I (came|arrived), the lesson had started", "The lesson had started when I (came|arrived)"], "aux,verb", "when / come / lesson / start"],
    ["U allaqachon ketgan edi.", ["(He|She) had already (gone|left)", "(He|She) had (gone|left) already"], "aux,verb", "he yoki she / go yoki leave / already"],
    ["Biz ovqat yeb bo'lgan edik.", ["We had [already] eaten [food] [already]"], "aux,verb", "eat (3-shakl) / already"],
    ["Ular ishni tugatgan edi.", ["They had finished [the] work"], "aux,verb", "finish / work"],
    ["Men u haqida eshitmagan edim.", ["I had not heard [about (him|her|it)]"], "neg,aux,verb", "hear (3-shakl) / about"],
    ["U kitobni o'qimagan edi.", ["(He|She) had not read [the] book"], "neg,aux", "he yoki she / read / book"],
    ["Sen ovqat yegan eding-mi?", ["Had you eaten [food]"], "q,aux,verb", "eat (3-shakl)"],
    ["U ketmasdan oldin biz kelgan edik.", ["We had come before (he|she) left"], "aux,verb", "come / before / leave"]
  ]
};
TENSES.fp = {
  t: "Future Perfect", u: "Kelasi tugallangan zamon",
  about: ["Kelajakdagi ma'lum paytgacha tugagan bo'ladigan harakat haqida gapirganda ishlatiladi.", "will have + V3. Odatda by (-gacha) bilan keladi."],
  form: [["Darak gap", "S + will have + V3"], ["Inkor gap", "S + will not (won't) have + V3"], ["So'roq gap", "Will + S + have + V3 ?"]],
  use: ["Kelajakdagi paytgacha tugaydigan ish: I will have finished by 5.", "Vaqt hisobi: By next year we will have lived here for ten years."],
  sig: "by 5 o'clock, by tomorrow, by next year, by the time",
  ex: [["I will have finished by 5 o'clock.", "Men soat 5 gacha tugatgan bo'laman."], ["She will have left by tomorrow.", "U ertagacha ketgan bo'ladi."], ["Will you have eaten by then?", "O'sha paytgacha ovqat yegan bo'lasanmi?"], ["They will not have arrived yet.", "Ular hali yetib kelmagan bo'ladi."]],
  q: [
    ["Men soat 5 gacha ishni tugatgan bo'laman.", ["I will have finished [the] work by (5|five) [o'clock]", "By (5|five) [o'clock] I will have finished [the] work"], "aux,verb", "finish / work / by 5"],
    ["U ertagacha ketgan bo'ladi.", ["(He|She) will have (left|gone) by tomorrow", "By tomorrow (he|she) will have (left|gone)"], "aux,verb", "he yoki she / leave / by tomorrow"],
    ["Ular uyga yetib kelgan bo'ladi.", ["They will have arrived [home]", "They will have got home"], "aux,verb", "arrive / home"],
    ["Men xatni yozib bo'lgan bo'laman.", ["I will have written (a|the) letter [by then]"], "aux,verb", "write (3-shakl) / letter"],
    ["Men ishni tugatmagan bo'laman.", ["I will not have finished [the] work"], "neg,aux,verb", "finish / work"],
    ["U kelmagan bo'ladi.", ["(He|She) will not have (come|arrived) [yet]"], "neg,aux,verb", "he yoki she / come yoki arrive"],
    ["Sen ovqat yegan bo'lasanmi?", ["Will you have eaten [by then]"], "q,aux,verb", "eat (3-shakl)"],
    ["U bu kitobni o'qib bo'lgan bo'ladimi?", ["Will (he|she) have read this book [by then]"], "q,aux,verb", "he yoki she / read / this book"]
  ]
};
TENSES.ppc = {
  t: "Present Perfect Continuous", u: "Hozirgi tugallangan davomli zamon",
  about: ["O'tgan paytda boshlanib, hozirgacha davom etayotgan harakat haqida gapirganda ishlatiladi. Harakatning davomiyligi muhim.", "have / has + been + V-ing."],
  form: [["Darak gap", "I / you / we / they + have been + V-ing\nhe / she / it + has been + V-ing"], ["Inkor gap", "have / has + not + been + V-ing"], ["So'roq gap", "Have / Has + S + been + V-ing ?"]],
  use: ["Hozirgacha davom etgan harakat: I have been learning English for two years.", "Qancha vaqt: How long have you been waiting?"],
  sig: "for (-dan beri, muddat), since (-dan beri, boshlanish payti), all day, how long",
  ex: [["I have been learning English for two years.", "Men ikki yildan beri inglizcha o'rganyapman."], ["She has been working since morning.", "U ertalabdan beri ishlayapti."], ["How long have you been waiting?", "Qancha vaqtdan beri kutyapsiz?"], ["It has been raining all day.", "Kun bo'yi yomg'ir yog'yapti."]],
  q: [
    ["Men ikki yildan beri inglizcha o'rganyapman.", ["I have been learning English for (2|two) years"], "aux,verb", "learn / English / for 2 years"],
    ["U ertalabdan beri ishlayapti.", ["(He|She) has been working since [the] morning"], "aux,verb,s", "he yoki she / work / since morning"],
    ["Biz bir soatdan beri kutyapmiz.", ["We have been waiting for (an|one|1) hour"], "aux,verb", "wait / for an hour"],
    ["Ular uzoq vaqtdan beri o'qiyapti.", ["They have been studying [for a long time]"], "aux,verb", "study / for a long time"],
    ["Men uzoq vaqtdan beri uxlamayapman.", ["I have not been sleeping [for a long time]"], "neg,aux,verb", "sleep"],
    ["U kun bo'yi ishlamayapti.", ["(He|She) has not been working [all day]"], "neg,aux,s", "he yoki she / work / all day"],
    ["Qancha vaqtdan beri kutyapsan?", ["How long have you been waiting"], "q,aux,order", "how long / wait"],
    ["U qancha vaqtdan beri o'qiyapti?", ["How long has (he|she) been studying"], "q,aux,order", "how long / study"]
  ]
};
TENSES.papc = {
  t: "Past Perfect Continuous", u: "O'tgan tugallangan davomli zamon",
  about: ["O'tgan paytdagi boshqa bir harakatdan oldin boshlanib, o'sha paytgacha davom etgan harakat haqida gapirganda ishlatiladi.", "had been + V-ing."],
  form: [["Darak gap", "S + had been + V-ing"], ["Inkor gap", "S + had not (hadn't) been + V-ing"], ["So'roq gap", "Had + S + been + V-ing ?"]],
  use: ["O'tgan paytgacha davom etgan jarayon: I had been working for two hours when he came.", "Sababni tushuntirish: She was tired because she had been running."],
  sig: "for, since, before, when, how long",
  ex: [["I had been working for two hours when he came.", "U kelganda men ikki soatdan beri ishlayotgan edim."], ["She was tired because she had been running.", "U charchagan edi, chunki yugurayotgan edi."], ["They had been waiting for an hour before the bus arrived.", "Avtobus kelguncha ular bir soat kutgan edi."], ["How long had you been learning English?", "Qancha vaqtdan beri inglizcha o'rganayotgan eding?"]],
  q: [
    ["U kelganda men ikki soatdan beri ishlayotgan edim.", ["I had been working for (2|two) hours when (he|she) (came|arrived)", "When (he|she) (came|arrived), I had been working for (2|two) hours"], "aux,verb", "work / for 2 hours / when / come"],
    ["U charchagan edi, chunki u yugurayotgan edi.", ["(He|She) was tired because (he|she) had been running"], "aux,verb", "tired / because / run (-ing: n ikkilanadi)"],
    ["Biz bir soatdan beri kutayotgan edik.", ["We had been waiting for (an|one|1) hour"], "aux,verb", "wait / for an hour"],
    ["Ular uzoq vaqt o'qiyotgan edi.", ["They had been studying [for a long time]"], "aux,verb", "study / for a long time"],
    ["Men uxlamayotgan edim.", ["I had not been sleeping"], "neg,aux,verb", "sleep"],
    ["U ishlamayotgan edi.", ["(He|She) had not been working"], "neg,aux,verb", "he yoki she / work"],
    ["Sen qancha vaqtdan beri o'qiyotgan eding?", ["How long had you been studying"], "q,aux,order", "how long / study"],
    ["U kutayotgan edimi?", ["Had (he|she) been waiting"], "q,aux,verb", "he yoki she / wait"]
  ]
};
TENSES.fpc = {
  t: "Future Perfect Continuous", u: "Kelasi tugallangan davomli zamon",
  about: ["Kelajakdagi ma'lum paytgacha qancha vaqt davom etgan bo'lishini aytishda ishlatiladi. Kundalik gapda kam uchraydi.", "will have been + V-ing."],
  form: [["Darak gap", "S + will have been + V-ing"], ["Inkor gap", "S + will not have been + V-ing"], ["So'roq gap", "Will + S + have been + V-ing ?"]],
  use: ["Kelajakda davomiylik: By next year I will have been working here for five years.", "Vaqt hisobi: By 6 she will have been studying for three hours."],
  sig: "by next year, by 6 o'clock, for + muddat",
  ex: [["By next year I will have been working here for five years.", "Kelasi yilga kelib men bu yerda besh yildan beri ishlayotgan bo'laman."], ["She will have been studying for three hours by 6.", "Soat 6 ga borib u uch soatdan beri o'qiyotgan bo'ladi."], ["How long will you have been waiting?", "Qancha vaqtdan beri kutayotgan bo'lasiz?"]],
  q: [
    ["Kelasi yil men besh yildan beri shu yerda ishlayotgan bo'laman.", ["I will have been working here for (5|five) years [by next year]", "By next year I will have been working here for (5|five) years"], "aux,verb", "work / here / for 5 years"],
    ["U soat 6 gacha uch soatdan beri o'qiyotgan bo'ladi.", ["(He|She) will have been studying for (3|three) hours [by (6|six) [o'clock]]", "By (6|six) [o'clock] (he|she) will have been studying for (3|three) hours"], "aux,verb", "he yoki she / study / for 3 hours / by 6"],
    ["Biz bir soatdan beri kutayotgan bo'lamiz.", ["We will have been waiting for (an|one|1) hour"], "aux,verb", "wait / for an hour"],
    ["Ular ikki yildan beri o'rganayotgan bo'ladi.", ["They will have been learning [English] for (2|two) years"], "aux,verb", "learn / for 2 years"],
    ["Men uxlamayotgan bo'laman.", ["I will not have been sleeping"], "neg,aux,verb", "sleep"],
    ["U ishlamayotgan bo'ladi.", ["(He|She) will not have been working"], "neg,aux,verb", "he yoki she / work"],
    ["Sen qancha vaqtdan beri kutayotgan bo'lasan?", ["How long will you have been waiting"], "q,aux,order", "how long / wait"],
    ["U o'qiyotgan bo'ladimi?", ["Will (he|she) have been studying"], "q,aux,verb", "he yoki she / study"]
  ]
};

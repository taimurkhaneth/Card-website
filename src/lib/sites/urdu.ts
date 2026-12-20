/* Urdu for the invitation websites: whole lines in UR_DICT, and rules for lines with names, dates and numbers.
   Venue names stay as written; cities, family names and people's names are written in Urdu. */

const MON: Record<string, string> = { January: "جنوری", February: "فروری", March: "مارچ", April: "اپریل", May: "مئی", June: "جون", July: "جولائی", August: "اگست", September: "ستمبر", October: "اکتوبر", November: "نومبر", December: "دسمبر" };
const DAY: Record<string, string> = { Monday: "پیر", Tuesday: "منگل", Wednesday: "بدھ", Thursday: "جمعرات", Friday: "جمعہ", Saturday: "ہفتہ", Sunday: "اتوار" };
const NUMW: Record<string, string> = { one: "ایک", two: "دو", three: "تین", four: "چار", five: "پانچ", six: "چھ", seven: "سات", eight: "آٹھ", nine: "نو", ten: "دس", eleven: "گیارہ", twelve: "بارہ" };
const CITY: Record<string, string> = { Lahore: "لاہور", Karachi: "کراچی", Islamabad: "اسلام آباد", Rawalpindi: "راولپنڈی", Murree: "مری", "Nathia Gali": "نتھیا گلی", Pakistan: "پاکستان" };
export const NAME: Record<string, string> = {
  Ahmed: "احمد", Khan: "خان", Raza: "رضا", Malik: "ملک", Hussain: "حسین", Siddiqui: "صدیقی", Ali: "علی", Sheikh: "شیخ", Butt: "بٹ", Qureshi: "قریشی", Shah: "شاہ",
  Rana: "رانا", Iqbal: "اقبال", Nawaz: "نواز", Javed: "جاوید", Farooq: "فاروق", Mirza: "مرزا", Khalid: "خالد", Akhtar: "اختر", Baig: "بیگ", Chaudhry: "چودھری",
  Yousaf: "یوسف", Mir: "میر", Saeed: "سعید", Abbasi: "عباسی", Amin: "امین", Anwar: "انور", Awan: "اعوان", Bukhari: "بخاری", Chishti: "چشتی", Chughtai: "چغتائی",
  Dar: "ڈار", Farhan: "فرحان", Farooqi: "فاروقی", Hameed: "حمید", Hashmi: "ہاشمی", Hassan: "حسن", Jafri: "جعفری", Jilani: "جیلانی", Kamal: "کمال", Kazmi: "کاظمی",
  Kureishi: "قریشی", Lodhi: "لودھی", Mahmood: "محمود", Mughal: "مغل", Nadeem: "ندیم", Naveed: "نوید", Nawabi: "نوابی", Nizami: "نظامی", Qadri: "قادری", Qamar: "قمر",
  Qazi: "قاضی", Rahman: "رحمان", Rashid: "راشد", Rauf: "رؤف", Rehman: "رحمٰن", Rizvi: "رضوی", Sarmad: "سرمد", Sethi: "سیٹھی", Sohail: "سہیل", Tariq: "طارق",
  Warsi: "وارثی", Yasin: "یاسین", Zubair: "زبیر", Zuberi: "زبیری", Faisal: "فیصل", Ayesha: "عائشہ", Siddiq: "صدیق", Rubab: "رباب", Ambreen: "عنبرین", Asim: "عاصم",
  Sadia: "سعدیہ", Kashif: "کاشف", Lubna: "لبنیٰ", Imran: "عمران", Saira: "سائرہ", Kamran: "کامران", Nadia: "نادیہ", Tahir: "طاہر", Farzana: "فرزانہ", Anjum: "انجم",
  Saima: "صائمہ", Shazia: "شازیہ", Nusrat: "نصرت", Rubina: "روبینہ", Abdul: "عبدال", Zahra: "زہرا",
};
const nm = (s: string) => s.split(" ").map(w => NAME[w] ?? w).join(" ").replace("عبدال رؤف", "عبدالرؤف");
const num = (w: string) => NUMW[w.toLowerCase()] ?? w;
const date = (s: string) => {
  let m = s.match(/^(\w+day), (\d+) (\w+) (\d{4})$/);
  if (m && DAY[m[1]] && MON[m[3]]) return `${DAY[m[1]]}، ${m[2]} ${MON[m[3]]} ${m[4]}`;
  m = s.match(/^(\d+) (\w+)(?: (\d{4}))?$/);
  if (m && MON[m[2]]) return `${m[1]} ${MON[m[2]]}${m[3] ? ` ${m[3]}` : ""}`;
  return null;
};
const time = (s: string) => {
  const m = s.match(/^(\d+):(\d\d) (am|pm)$/); if (!m) return null;
  const h = +m[1], pm = m[3] === "pm";
  const part = !pm ? (h < 12 ? "صبح" : "رات") : h === 12 || h < 3 ? "دوپہر" : h < 5 ? "سہ پہر" : h < 8 ? "شام" : "رات";
  return `${part} ${m[1]}:${m[2]} بجے`;
};
const T = "(\\d+:\\d\\d (?:am|pm))";
const PARTY: Record<string, string> = {
  "a ballet birthday party": "بیلے سالگرہ پارٹی", "a fairy garden party": "پریوں کے باغ والی پارٹی", "a dinosaur birthday party": "ڈائنوسار سالگرہ پارٹی",
  "a unicorn birthday party": "یونی کورن سالگرہ پارٹی", "a space birthday party": "خلائی سالگرہ پارٹی", "an under-the-sea party": "سمندر کی تہہ والی پارٹی",
  "a safari birthday party": "سفاری سالگرہ پارٹی", "a pirate birthday party": "بحری قزاقوں والی سالگرہ پارٹی",
};
const COUNT: Record<string, string> = { gatherings: "تقریبات", celebrations: "تقریبات", nights: "راتیں", stops: "پڑاؤ" };
const MOVER: Record<string, string> = { "A carriage": "شاہی بگھی", "A rocket": "راکٹ", "The unicorn": "یونی کورن", "The safari jeep": "سفاری جیپ", "The ship": "جہاز" };

type Ctx = Record<string, string>;
type Rule = [RegExp, (m: RegExpMatchArray, t: (s: string) => string, c: Ctx) => string | null];
const girl = (c: Ctx) => c.__g !== "m";
const turning = (n: string, c: Ctx) => `${num(n)} سال ${girl(c) ? "کی ہو رہی ہے" : "کا ہو رہا ہے"}`;

export const UR_RULES: Rule[] = [
  [/^(\w+day, \d+ \w+ \d{4})$/, m => date(m[1])],
  [/^(\d+ \w+(?: \d{4})?)$/, m => date(m[1])],
  [new RegExp(`^${T}$`), m => time(m[1])],
  [new RegExp(`^${T} to ${T}$`), m => `${time(m[1])} سے ${time(m[2])} تک`],
  [new RegExp(`^${T} at (.+)$`), (m, t) => `${time(m[1])}، ${t(m[2])}`],
  [new RegExp(`^(.+?) · ${T} · (.+)$`), (m, t) => `${t(m[1])} · ${time(m[2])} · ${t(m[3])}`],
  [new RegExp(`^${T} · (.+)$`), (m, t) => `${time(m[1])} · ${t(m[2])}`],
  [/^(\d+) – (\d+) (\w+) (\d{4}) · (.+)$/, (m, t) => MON[m[3]] ? `${m[1]} تا ${m[2]} ${MON[m[3]]} ${m[4]} · ${t(m[5])}` : null],
  [/^(\w+) Family$/, m => `${NAME[m[1]] ?? m[1]} خاندان`],
  [/^Dear (.+),$/, (m, t) => `محترم ${t(m[1])}،`],
  [/^Ahoy, (.+)!$/, (m, t) => `آہوئے، ${t(m[1])}!`],
  [/^Calling the (.+),$/, (m, t) => `${t(m[1])} کے نام پیغام،`],
  [/^1 seat$/, () => "1 نشست"],
  [/^(\d+) seats$/, m => `${m[1]} نشستیں`],
  [/^(\d+) (gatherings|celebrations|nights|stops) · (\d+) seats?$/, m => `${m[1]} ${COUNT[m[2]]} · ${m[3]} نشستیں`],
  [/^Kindly reply by (.+)$/, m => { const d = date(m[1]); return d ? `براہِ کرم ${d} تک جواب دیں` : null; }],
  [/^With love, the (\w+) and (\w+) families$/, m => `محبت کے ساتھ، ${nm(m[1])} اور ${nm(m[2])} خاندان`],
  [/^Hosted by the (\w+) and (\w+) families$/, m => `میزبان: ${nm(m[1])} اور ${nm(m[2])} خاندان`],
  [/^Issued with love by the (\w+) and (\w+) families$/, m => `${nm(m[1])} اور ${nm(m[2])} خاندان کی جانب سے محبت کے ساتھ`],
  [/^With love, (.+)$/, (m, t) => `محبت کے ساتھ، ${t(m[1])}`],
  [/^Mr & Mrs (\w+)$/, m => `جناب و بیگم ${nm(m[1])}`],
  [/^Mr & Mrs (\w+) invite you to (.+) for their (daughter|son)$/, m => PARTY[m[2]] ? `جناب و بیگم ${nm(m[1])} آپ کو ${m[3] === "son" ? "اپنے بیٹے" : "اپنی بیٹی"} کی ${PARTY[m[2]]} میں مدعو کرتے ہیں` : null],
  [/^Mr\. ([\w ]+?) and Mrs\. ([\w ]+)$/, m => `جناب ${nm(m[1])} اور محترمہ ${nm(m[2])}`],
  [/^on the wedding of their (son|daughter), (\w+)$/, (m, t) => `${m[1] === "son" ? "اپنے بیٹے" : "اپنی بیٹی"} ${t(m[2])} کی شادی کے موقع پر`],
  [/^who is turning (\w+)\.?$/, (m, _t, c) => `جو ${turning(m[1], c)}۔`],
  [/^(\w+) is turning (\w+)$/, (m, t, c) => `${t(m[1])} ${turning(m[2], c)}`],
  [/^is turning (\w+)$/, (m, _t, c) => turning(m[1], c)],
  [/^We have kept (\w+) seats? for you\.$/, m => `ہم نے آپ کے لیے ${num(m[1])} ${m[1] === "one" ? "نشست" : "نشستیں"} رکھی ہیں۔`],
  [/^A birthday message for (\w+) \(optional\)$/, (m, t) => `${t(m[1])} کے لیے سالگرہ کا پیغام (اختیاری)`],
  [/^Please let us know, for up to (\d+) guests?\.$/, m => `براہِ کرم ہمیں بتائیں، زیادہ سے زیادہ ${m[1]} مہمانوں کے لیے۔`],
  [/^Please let us know for each night, for up to (\d+) guests?\.$/, m => `براہِ کرم ہر رات کے لیے بتائیں، زیادہ سے زیادہ ${m[1]} مہمانوں کے لیے۔`],
  [/^Please let us know for each (?:event|gathering|celebration|stop), for up to (\d+) guests?\.$/, m => `براہِ کرم ہر تقریب کے لیے بتائیں، زیادہ سے زیادہ ${m[1]} مہمانوں کے لیے۔`],
  [/^Your reply has been sent to the (\w+) and (\w+) families\.$/, m => `آپ کا جواب ${nm(m[1])} اور ${nm(m[2])} خاندانوں کو بھیج دیا گیا ہے۔`],
  [/^Your reply has been sent to (.+)\.$/, (m, t) => `آپ کا جواب ${t(m[1])} کو بھیج دیا گیا ہے۔`],
  [/^Attending, (\d+) guests?$/, m => `شرکت، ${m[1]} مہمان`],
  [/^of (\d+)$/, m => `${m[1]} میں سے`],
  [/^Good to know: (.+)$/, (m, t) => `مفید معلومات: ${t(m[1])}`],
  [/^(A carriage|A rocket|The unicorn|The safari jeep|The ship) is (?:on its way|coming|sailing) for the (.+)$/, (m, t) => `${MOVER[m[1]]} ${t(m[2])} کے لیے راستے میں ہے`],
  [/^(One|Two|Three|Four|Five|Six) (celebrations|nights|gatherings), and a (?:place|lantern lit) for the (.+) at each\.$/, (m, t) => `${num(m[1])} ${COUNT[m[2]]}، اور ہر ایک میں ${t(m[3])} کے لیے ${m[2] === "nights" ? "ایک چراغ روشن" : "جگہ"}۔`],
  [/^(One|Two|Three|Four|Five|Six) stops for the (.+?)\.? ?(Scroll, and the map follows\.)?$/, (m, t) => `${t(m[2])} کے لیے ${num(m[1])} پڑاؤ۔${m[3] ? " نیچے چلیں، نقشہ ساتھ چلے گا۔" : ""}`],
  [/^(\d+) guests? · (\d+) stops$/, m => `${m[1]} مہمان · ${m[2]} پڑاؤ`],
  [/^(?:Let us know|Tell us who is coming to) each stop, for up to (\d+) guests?\.$/, m => `ہر پڑاؤ کے لیے بتائیں، زیادہ سے زیادہ ${m[1]} مہمانوں کے لیے۔`],
  [/^Let us know for each stop, for up to (\d+) guests?\.$/, m => `ہر پڑاؤ کے لیے بتائیں، زیادہ سے زیادہ ${m[1]} مہمانوں کے لیے۔`],
  [/^Tell us who is coming to each stop, for up to (\d+) guests?\.$/, m => `ہر پڑاؤ کے لیے بتائیں کہ کون آ رہا ہے، زیادہ سے زیادہ ${m[1]} مہمان۔`],
  [/^The (.+) is invited to (\w+) gatherings?\.$/, (m, t) => `${t(m[1])} کو ${num(m[2])} تقریبات میں مدعو کیا گیا ہے۔`],
  [/^the (.+ Family)$/, (m, t) => t(m[1])],
  [/^with (\w+) seats? reserved in their honour\.$/, m => `ان کے اعزاز میں ${num(m[1])} نشستیں مخصوص ہیں۔`],
  [/^(\w+) seats? reserved for you$/, m => `آپ کے لیے ${num(m[1])} نشستیں مخصوص ہیں`],
  [/^Tap to dig \((\d+) more\)$/, m => `کھودنے کے لیے تھپتھپائیں (${m[1]} بار اور)`],
  [/^Stop (\d+)$/, m => `پڑاؤ ${m[1]}`],
  [/^Stop (\d+) · (.+)$/, (m, t) => `پڑاؤ ${m[1]} · ${t(m[2])}`],
  [/^(\d{4}) · (.+)$/, (m, t) => `${m[1]} · ${t(m[2])}`],
  [/^· (.+)$/, (m, t) => `· ${t(m[1])}`],
  [/^there lived a little princess called (.+)$/, (m, t) => `ایک ننھی شہزادی رہتی تھی جس کا نام ${t(m[1])} تھا`],
  [/^(.+), (Lahore|Karachi|Islamabad|Rawalpindi|Murree)$/, (m, t) => `${t(m[1])}، ${CITY[m[2]]}`],
  [/^(Lahore|Karachi|Islamabad|Rawalpindi|Murree|Nathia Gali)$/, m => CITY[m[1]]],
  [/^(\w+) & (\w+)$/, (m, t) => `${t(m[1])} و ${t(m[2])}`],
  [/^(\w+) (\w+) and (\w+) (\w+)$/, m => NAME[m[2]] && NAME[m[4]] ? `${nm(m[1] + " " + m[2])} اور ${nm(m[3] + " " + m[4])}` : null],
];

export const UR_DICT: Record<string, string> = {
  // Shared buttons, labels and the reply form
  "Add to calendar": "کیلنڈر میں شامل کریں", "Directions": "راستہ", "Play music": "موسیقی چلائیں", "Pause music": "موسیقی روکیں",
  "Directions will be added once the venue is confirmed.": "مقام کی تصدیق کے بعد راستہ شامل کر دیا جائے گا۔",
  "A Google Maps link will be added once the venue is confirmed.": "مقام کی تصدیق کے بعد گوگل میپس کا لنک شامل کر دیا جائے گا۔",
  "When": "کب", "Time": "وقت", "Where": "کہاں", "Venue": "مقام", "Dress-up": "لباس", "Dress code": "لباس", "Good to know": "مفید معلومات", "Good to know:": "مفید معلومات:",
  "days": "دن", "hours": "گھنٹے", "minutes": "منٹ", "seconds": "سیکنڈ",
  "Until the party": "پارٹی میں باقی وقت", "Until the ball": "شاہی تقریب میں باقی وقت", "Until the Nikah": "نکاح میں باقی وقت", "Until the Baraat": "بارات میں باقی وقت",
  "Yes, we'll be there": "جی ہاں، ہم آئیں گے", "Sorry, we can't come": "معذرت، ہم نہیں آ سکیں گے", "Joyfully accept": "خوشی سے قبول ہے", "Regretfully decline": "معذرت کے ساتھ انکار",
  "Guests attending": "شرکت کرنے والے مہمان", "Send our reply": "جواب بھیجیں", "Sending…": "بھیجا جا رہا ہے…", "Thank you": "شکریہ", "Not attending": "شرکت نہیں",
  "Change our reply": "جواب تبدیل کریں", "Please choose a reply for every event.": "براہِ کرم ہر تقریب کے لیے جواب منتخب کریں۔", "(optional)": "(اختیاری)",
  "A message or dua for the couple (optional)": "دولہا دلہن کے لیے پیغام یا دعا (اختیاری)", "Your reply": "آپ کا جواب",
  "This is a sample. Open it as one of the invited families:": "یہ ایک نمونہ ہے۔ اسے کسی مدعو خاندان کے طور پر کھولیں:",
  "Each invited family replies from their own link, which shows the seats kept for them.": "ہر مدعو خاندان اپنے لنک سے جواب دیتا ہے، جس میں ان کے لیے رکھی گئی نشستیں نظر آتی ہیں۔",
  "Each invited family replies from their own link, which shows the nights they are invited to and the seats kept for them.": "ہر مدعو خاندان اپنے لنک سے جواب دیتا ہے، جس میں وہ راتیں اور نشستیں نظر آتی ہیں جن کے لیے انہیں مدعو کیا گیا ہے۔",
  "Each invited family replies from their own link, which shows the celebrations they are invited to and the seats kept for them.": "ہر مدعو خاندان اپنے لنک سے جواب دیتا ہے، جس میں وہ تقریبات اور نشستیں نظر آتی ہیں جن کے لیے انہیں مدعو کیا گیا ہے۔",
  "Each invited family replies from their own link, which shows their stops and the seats kept for them.": "ہر مدعو خاندان اپنے لنک سے جواب دیتا ہے، جس میں ان کے پڑاؤ اور نشستیں نظر آتی ہیں۔",
  "Each invited family replies from their own link, with a guest pass showing their stops and seats.": "ہر مدعو خاندان اپنے لنک سے جواب دیتا ہے، جہاں مہمان پاس پر ان کے پڑاؤ اور نشستیں درج ہیں۔",
  "Each invited family replies from their own private link, which shows the gatherings they are invited to and the seats kept for them.": "ہر مدعو خاندان اپنے نجی لنک سے جواب دیتا ہے، جس میں وہ تقریبات اور نشستیں نظر آتی ہیں جن کے لیے انہیں مدعو کیا گیا ہے۔",
  "Each invited family receives its own farmaan, with their gatherings and seats written on it.": "ہر مدعو خاندان کو اپنا فرمان ملتا ہے، جس پر ان کی تقریبات اور نشستیں لکھی ہوتی ہیں۔",
  "Each invited family replies from their own farmaan, which shows the gatherings they are invited to and the seats reserved for them.": "ہر مدعو خاندان اپنے فرمان سے جواب دیتا ہے، جس میں ان کی تقریبات اور مخصوص نشستیں درج ہیں۔",
  "A Noor-e-Rasm birthday website": "نورِ رسم کی سالگرہ ویب سائٹ", "A Noor-e-Rasm wedding website": "نورِ رسم کی شادی ویب سائٹ",
  "Sample website. All names, families, dates and venues are fictional.": "نمونہ ویب سائٹ۔ تمام نام، خاندان، تاریخیں اور مقامات فرضی ہیں۔",
  "Sample website. All names, families and venues are fictional.": "نمونہ ویب سائٹ۔ تمام نام، خاندان اور مقامات فرضی ہیں۔",
  "Sample website. All names, families, dates, venues and the story are fictional.": "نمونہ ویب سائٹ۔ تمام نام، خاندان، تاریخیں، مقامات اور کہانی فرضی ہیں۔",
  "Birthday party": "سالگرہ کی تقریب", "Islamabad": "اسلام آباد", "Lahore": "لاہور", "Karachi": "کراچی", "Rawalpindi": "راولپنڈی", "Murree": "مری", "Nathia Gali": "نتھیا گلی",

  // Birthday welcome lines, dress-up and notes
  "Join us for a magical birthday celebration!": "ایک جادوئی سالگرہ کی خوشیوں میں ہمارے ساتھ شامل ہوں!",
  "A little dance, a lot of joy, and a birthday to remember!": "تھوڑا سا رقص، ڈھیر ساری خوشی، اور ایک یادگار سالگرہ!",
  "Get ready for an out-of-this-world birthday adventure!": "ایک ایسی سالگرہ کے لیے تیار ہو جائیں جو اس دنیا سے باہر کی ہے!",
  "Roar with us as we celebrate another amazing year!": "ایک اور شاندار سال کی خوشی میں ہمارے ساتھ دہاڑیں!",
  "Join our little explorer for a wild birthday celebration!": "ہمارے ننھے مہم جو کی سالگرہ کی دھوم میں شامل ہوں!",
  "Ahoy, mateys! You're invited to a birthday treasure hunt!": "آہوئے، ساتھیو! آپ سالگرہ کے خزانے کی تلاش میں مدعو ہیں!",
  "Come as a princess or prince": "شہزادی یا شہزادے بن کر آئیں", "Wings and wands welcome": "پری کے پر اور جادو کی چھڑی کے ساتھ آئیں",
  "Come as a mermaid or pirate": "جل پری یا بحری قزاق بن کر آئیں",
  "Pastel colours, unicorns and a little sparkle welcome!": "ہلکے رنگ، یونی کورن اور تھوڑی سی چمک، سب خوش آمدید!",
  "Pretty party outfits; ballet-inspired accessories are welcome!": "خوبصورت پارٹی لباس؛ بیلے والی سجاوٹ خوش آمدید!",
  "Come as an astronaut, alien or space explorer!": "خلاباز، خلائی مخلوق یا خلائی مہم جو بن کر آئیں!",
  "Dino explorers welcome! Wear your favourite dinosaur colours.": "ڈائنو مہم جو خوش آمدید! اپنے پسندیدہ ڈائنوسار کے رنگ پہنیں۔",
  "Explorer hats and safari-inspired outfits welcome!": "مہم جو ٹوپیاں اور سفاری لباس خوش آمدید!",
  "Pirates and mermaids welcome! Come ready for an adventure.": "بحری قزاق اور جل پریاں خوش آمدید! مہم کے لیے تیار ہو کر آئیں۔",
  "Cake cutting at 5:30 pm, and a royal photo corner all evening.": "شام 5:30 بجے کیک کٹے گا، اور ساری شام شاہی تصویری کارنر سجا رہے گا۔",
  "Face painting and a wand-making table for every little fairy.": "ہر ننھی پری کے لیے چہرے پر رنگ اور جادو کی چھڑی بنانے کی میز۔",
  "Cake cutting at 5:00 pm, then a bubble show. A spare set of clothes may come in handy.": "شام 5 بجے کیک کٹے گا، پھر بلبلوں کا شو۔ ایک اضافی جوڑا کام آ سکتا ہے۔",
  "Cake cutting at 5:30 pm, and a glitter-tattoo corner for every little unicorn.": "شام 5:30 بجے کیک کٹے گا، اور ہر ننھے یونی کورن کے لیے چمکیلے ٹیٹو کا کارنر۔",
  "A short dance show at 6:00 pm, then cake on the stage.": "شام 6 بجے ایک مختصر رقص، پھر اسٹیج پر کیک۔",
  "Mission control opens at 4:30 pm. Cake launch at 6:00 pm.": "مشن کنٹرول سہ پہر 4:30 بجے کھلے گا۔ کیک کی لانچ شام 6 بجے۔",
  "A fossil dig in the sand pit for every little explorer, then cake at 5:00 pm.": "ہر ننھے مہم جو کے لیے ریت میں فوسل کی کھدائی، پھر شام 5 بجے کیک۔",
  "An animal-spotting trail in the garden, then cake at 5:30 pm.": "باغ میں جانور ڈھونڈنے کی سیر، پھر شام 5:30 بجے کیک۔",
  "A treasure hunt starts at 5:30 pm. Every pirate goes home with a little loot.": "شام 5:30 بجے خزانے کی تلاش شروع ہو گی۔ ہر قزاق تھوڑا سا خزانہ لے کر گھر جائے گا۔",
  "Thank you for being part of Ayla’s story.": "آئلہ کی کہانی کا حصہ بننے کا شکریہ۔",
  "Thank you for sprinkling a little magic on Inaya’s day.": "عنایہ کے دن پر تھوڑا سا جادو بکھیرنے کا شکریہ۔",
  "Thank you for making a splash on Mehreen’s day.": "مہرین کے دن کو یادگار بنانے کا شکریہ۔",
  "Thank you for adding a little sparkle to Areeba’s day.": "عریبہ کے دن میں چمک بھرنے کا شکریہ۔",
  "Thank you for coming to Maira’s little show.": "مائرہ کے ننھے شو میں آنے کا شکریہ۔",
  "Thank you for joining Rayyan’s mission.": "ریان کے مشن میں شامل ہونے کا شکریہ۔",
  "Thank you for stomping along on Zayan’s big day.": "زایان کے بڑے دن پر ساتھ دینے کا شکریہ۔",
  "Thank you for joining Inaya’s wild adventure.": "عنایہ کی جنگلی مہم میں شامل ہونے کا شکریہ۔",
  "Thank you for sailing with Hamza.": "حمزہ کے ساتھ سفر کرنے کا شکریہ۔",

  // Storybook Princess
  "Tap to open the book": "کتاب کھولنے کے لیے تھپتھپائیں", "The story of": "کہانی", "Once upon a time…": "ایک دفعہ کا ذکر ہے…",
  "Your carriage is on its way": "آپ کی بگھی راستے میں ہے", "to take you to the royal birthday ball.": "آپ کو شاہی سالگرہ کی تقریب تک لے جانے کے لیے۔",
  "request the pleasure of your company at the royal birthday ball of their daughter": "اپنی بیٹی کی شاہی سالگرہ کی تقریب میں آپ کی شرکت کے خواہاں ہیں",
  "You are invited to": "آپ مدعو ہیں", "the royal birthday ball": "شاہی سالگرہ کی تقریب",
  "Please reply before the clock strikes twelve": "گھڑی کے بارہ بجانے سے پہلے جواب دیں", "Tap the clock": "گھڑی کو تھپتھپائیں",
  "…and they all lived happily ever after.": "…اور پھر سب ہنسی خوشی رہنے لگے۔", "The End": "ختم شد",

  // Fairy Garden
  "Knock to visit the fairies": "پریوں سے ملنے کے لیے دستک دیں", "Knock again…": "پھر دستک دیں…", "One more knock!": "ایک اور دستک!", "Welcome, little fairy": "خوش آمدید، ننھی پری",
  "Welcome to the fairy garden": "پریوں کے باغ میں خوش آمدید", "Follow the mushroom trail": "کھمبیوں کا راستہ اپنائیں", "Each toadstool lights up as you reach it.": "ہر کھمبی آپ کے پہنچتے ہی روشن ہو جاتی ہے۔",
  "Make a wish": "ایک خواہش مانگیں", "Tap to blow": "پھونکنے کے لیے تھپتھپائیں", "The fairies are getting ready…": "پریاں تیار ہو رہی ہیں…", "Will you join us?": "کیا آپ ہمارے ساتھ ہوں گے؟",
  "Tap the flower": "پھول کو تھپتھپائیں", "See you in the garden!": "باغ میں ملاقات ہو گی!",

  // Mermaid Lagoon
  "Tap to open the shell": "سیپی کھولنے کے لیے تھپتھپائیں", "You are invited under the sea": "آپ سمندر کی تہہ میں مدعو ہیں", "Dive in": "غوطہ لگائیں",
  "Our sea friends bring the details": "ہمارے سمندری دوست تفصیلات لائے ہیں", "Come splash with us!": "ہمارے ساتھ پانی میں چھپاکے لگائیں!",
  "Our little mermaid is on her way…": "ہماری ننھی جل پری آ رہی ہے…", "A treasure for you": "آپ کے لیے ایک خزانہ", "Tap the chest": "صندوق کو تھپتھپائیں",
  "Message in a bottle": "بوتل میں پیغام", "Tap the bottle": "بوتل کو تھپتھپائیں", "See you under the sea!": "سمندر کی تہہ میں ملاقات ہو گی!",

  // The six story themes
  "Tap to open the cloud gate": "بادلوں کا دروازہ کھولنے کے لیے تھپتھپائیں", "Welcome to the cloud kingdom": "بادلوں کی سلطنت میں خوش آمدید", "The unicorn is on its way": "یونی کورن راستے میں ہے",
  "to carry you to the cloud kingdom.": "آپ کو بادلوں کی سلطنت تک لے جانے کے لیے۔", "Hop across the cloud islands": "بادلوں کے جزیروں پر چھلانگ لگائیں", "Each island floats up as you reach it.": "ہر جزیرہ آپ کے پہنچتے ہی اوپر تیر آتا ہے۔",
  "Make a wish on the star": "ستارے سے خواہش مانگیں", "Tap the star": "ستارے کو تھپتھپائیں", "A magical day is coming…": "ایک جادوئی دن آنے والا ہے…", "Open your gift": "اپنا تحفہ کھولیں", "Tap the gift": "تحفے کو تھپتھپائیں", "See you in the clouds!": "بادلوں میں ملاقات ہو گی!",
  "Wind the key": "چابی گھمائیں", "Wind it again…": "پھر گھمائیں…", "One more turn!": "بس ایک بار اور!", "Welcome to the show": "شو میں خوش آمدید", "Follow the dancing slippers": "ناچتی جوتیوں کے پیچھے چلیں",
  "Each step brings one more detail.": "ہر قدم ایک نئی تفصیل لاتا ہے۔", "Make her twirl": "اسے گھمائیں", "Tap the ballerina": "بیلرینا کو تھپتھپائیں", "Get ready for her big performance…": "اس کی بڑی پرفارمنس کے لیے تیار ہو جائیں…",
  "Raise the curtain": "پردہ اٹھائیں", "Tap the curtain": "پردے کو تھپتھپائیں", "See you at the show!": "شو میں ملاقات ہو گی!",
  "Tap to start the countdown": "الٹی گنتی شروع کرنے کے لیے تھپتھپائیں", "Lift-off!": "روانگی!", "Mission control is calling": "مشن کنٹرول بلا رہا ہے", "A rocket is on its way": "راکٹ راستے میں ہے",
  "to fly you to the party.": "آپ کو پارٹی تک اڑا لے جانے کے لیے۔", "Fly past the planets": "سیاروں کے پاس سے اڑیں", "Each planet holds one detail of the mission.": "ہر سیارے پر مشن کی ایک تفصیل ہے۔",
  "Land on the moon": "چاند پر اتریں", "Tap the moon": "چاند کو تھپتھپائیں", "Mission briefing coming soon…": "مشن کی بریفنگ جلد…", "Ready for launch?": "لانچ کے لیے تیار؟", "Press the button": "بٹن دبائیں", "See you in orbit!": "مدار میں ملاقات ہو گی!",
  "Tap the egg": "انڈے کو تھپتھپائیں", "It's moving…": "یہ ہل رہا ہے…", "One more tap!": "بس ایک بار اور!", "Hello, little dino!": "سلام، ننھے ڈائنو!", "Welcome to Dino Valley": "ڈائنو وادی میں خوش آمدید",
  "Our dinosaur friends bring the details": "ہمارے ڈائنوسار دوست تفصیلات لائے ہیں", "Wake up the volcano": "آتش فشاں کو جگائیں", "Tap the volcano": "آتش فشاں کو تھپتھپائیں", "The adventure starts soon…": "مہم جلد شروع ہو گی…",
  "Wake the baby T-rex": "ننھے ٹی ریکس کو جگائیں", "Tap the T-rex": "ٹی ریکس کو تھپتھپائیں", "See you in Dino Valley!": "ڈائنو وادی میں ملاقات ہو گی!",
  "Tap to open the safari gate": "سفاری دروازہ کھولنے کے لیے تھپتھپائیں", "The adventure begins": "مہم شروع ہوتی ہے", "Welcome to the safari": "سفاری میں خوش آمدید", "The safari jeep is on its way": "سفاری جیپ راستے میں ہے",
  "Hold on to your hats!": "اپنی ٹوپیاں سنبھال لیں!", "Look who's peeking out!": "دیکھیں کون جھانک رہا ہے!", "Our animal friends bring the details.": "ہمارے جانور دوست تفصیلات لائے ہیں۔", "What can you see?": "آپ کو کیا نظر آ رہا ہے؟",
  "Tap the binoculars": "دوربین کو تھپتھپائیں", "Ready for the adventure?": "مہم کے لیے تیار؟", "Your safari pass": "آپ کا سفاری پاس", "Tap the pass": "پاس کو تھپتھپائیں", "Welcome, explorer": "خوش آمدید، مہم جو", "See you on safari!": "سفاری پر ملاقات ہو گی!",
  "Tap to untie the map": "نقشہ کھولنے کے لیے تھپتھپائیں", "Ahoy!": "آہوئے!", "Ahoy! Land in sight": "آہوئے! زمین نظر آ گئی", "The ship is setting sail": "جہاز روانہ ہو رہا ہے", "to bring you to Treasure Island.": "آپ کو خزانے کے جزیرے تک لانے کے لیے۔",
  "Follow the treasure map": "خزانے کا نقشہ دیکھتے چلیں", "The trail draws itself as you go.": "آپ کے چلتے ہی راستہ خود بنتا جاتا ہے۔", "X marks the spot": "خزانہ یہیں ہے", "Tap to dig": "کھودنے کے لیے تھپتھپائیں",
  "All hands on deck soon…": "جلد سب عرشے پر…", "Hoist the flag": "جھنڈا لہرائیں", "Tap the flag": "جھنڈے کو تھپتھپائیں", "See you on Treasure Island, matey!": "خزانے کے جزیرے پر ملاقات ہو گی، ساتھی!",

  // Weddings: shared
  "Our Story": "ہماری کہانی", "The celebrations": "تقریبات", "The big day": "بڑا دن", "are getting married": "رشتۂ ازدواج میں بندھ رہے ہیں", "and": "اور",
  "Mehndi": "مہندی", "Mayon": "مایوں", "Nikah": "نکاح", "Baraat": "بارات", "BARAAT": "بارات", "Walima": "ولیمہ", "Dholki": "ڈھولکی", "Sufi Night": "صوفی رات", "The Nikah": "نکاح",
  "With the grace of Allah and the blessings of their elders,": "اللہ کے فضل اور بزرگوں کی دعاؤں کے ساتھ،",
  "joyfully announce the marriage of their children": "اپنے بچوں کی شادی کا خوشی سے اعلان کرتے ہیں",
  "“Allah is the Light of the heavens and the earth.”": "”اللہ آسمانوں اور زمین کا نور ہے۔“",
  "“And We have created you in pairs.”": "”اور ہم نے تمہیں جوڑوں کی صورت میں پیدا کیا۔“",
  "“And of His signs is this: He created for you helpmeets from yourselves that ye might find rest in them, and He ordained between you love and mercy.”": "”اور اس کی نشانیوں میں سے ہے کہ اس نے تمہارے لیے تمہاری ہی جنس سے جوڑے بنائے تاکہ تم ان سے سکون پاؤ، اور تمہارے درمیان محبت اور رحمت رکھ دی۔“",
  "Surah An-Nur 24:35, translated by Marmaduke Pickthall": "سورۃ النور 24:35", "Surah Ar-Rum 30:21, translated by Marmaduke Pickthall": "سورۃ الروم 30:21", "Surah An-Naba 78:8, translated by Marmaduke Pickthall": "سورۃ النبا 78:8",
  "Your duas are the gift we will treasure most.": "آپ کی دعائیں ہمارے لیے سب سے قیمتی تحفہ ہیں۔",
  "May your duas stay with us longer than any mehndi.": "آپ کی دعائیں کسی بھی مہندی سے زیادہ دیر ہمارے ساتھ رہیں۔",
  "May every lantern we light carry your duas with it.": "ہم جو بھی چراغ جلائیں، اس کے ساتھ آپ کی دعائیں ہوں۔",
  "Shaadi Mubarak": "شادی مبارک", "Six celebrations, one after another.": "ایک کے بعد ایک، چھ تقریبات۔", "Six gatherings, and a place for you at each.": "چھ تقریبات، اور ہر ایک میں آپ کی جگہ۔",
  "Six nights of celebration.": "جشن کی چھ راتیں۔", "Six stops across the city. Scroll, and the map follows.": "شہر بھر میں چھ پڑاؤ۔ نیچے چلیں، نقشہ ساتھ چلے گا۔", "Six stops along the way": "راستے میں چھ پڑاؤ",
  "Told in four nights.": "چار راتوں میں سنائی گئی۔", "The journey": "سفر", "The shaadi route": "شادی کا راستہ", "The royal gatherings": "شاہی تقریبات", "Next stop ↓": "اگلا پڑاؤ ↓",
  "The first gathering": "پہلی تقریب", "The second gathering": "دوسری تقریب", "The third gathering": "تیسری تقریب", "The fourth gathering": "چوتھی تقریب", "The fifth gathering": "پانچویں تقریب",
  "Light a lantern for us": "ہمارے لیے ایک چراغ جلائیں", "Tap to light the lantern": "چراغ جلانے کے لیے تھپتھپائیں", "Draw on the palm to begin": "شروع کرنے کے لیے ہتھیلی پر مہندی لگائیں", "Keep going…": "جاری رکھیں…",
  "Pull the tassel to open": "کھولنے کے لیے پھندنا کھینچیں", "Tap the seal to open": "کھولنے کے لیے مہر کو تھپتھپائیں", "Tap to open the dala": "ڈالا کھولنے کے لیے تھپتھپائیں",
  "Hold to bring them together": "دونوں کو ملانے کے لیے دبائے رکھیں", "Knock three times": "تین بار دستک دیں", "Scratch all three": "تینوں کو کھرچیں", "Show the date": "تاریخ دکھائیں",
  "Hop on board": "سوار ہو جائیں", "Admit": "داخلہ", "Knock to reply": "جواب کے لیے دستک دیں", "Press the seal to reply": "جواب کے لیے مہر دبائیں", "Tap the mandala to reply": "جواب کے لیے منڈالا کو تھپتھپائیں", "Tap the rickshaw to reply": "جواب کے لیے رکشے کو تھپتھپائیں", "Tap your lantern to light it and reply": "اپنا چراغ جلا کر جواب دیں", "Tap your pass to reply": "جواب کے لیے اپنا پاس تھپتھپائیں", "This farmaan is issued to": "یہ فرمان جاری کیا جاتا ہے", "Your guest pass": "آپ کا مہمان پاس", "A place at our table": "ہمارے دسترخوان پر ایک جگہ", "A royal farmaan of marriage": "شادی کا شاہی فرمان",
  "A map to our wedding": "ہماری شادی کا نقشہ", "A map to our weddingTap the seal to open": "ہماری شادی کا نقشہ: کھولنے کے لیے مہر کو تھپتھپائیں", "Follow the map, and we will be waiting at the end of it.": "نقشے پر چلیں، اس کے آخر میں ہم آپ کے منتظر ہوں گے۔",
  "four places on the map that led us here": "نقشے پر وہ چار جگہیں جو ہمیں یہاں تک لائیں", "painted panel by panel": "ایک ایک تختی پر رنگی ہوئی",
  "Horn OK please. See you at the shaadi!": "ہارن او کے پلیز۔ شادی پر ملاقات ہو گی!", "The GT Road": "جی ٹی روڈ", "University Campus": "یونیورسٹی کیمپس",
  "Ali and Zahra celebrate over five gatherings.": "علی اور زہرا پانچ تقریبات میں جشن منا رہے ہیں۔",

  // Weddings: dress codes
  "Blush, sage and soft jewel tones": "گلابی، ہلکا سبز اور نرم جواہراتی رنگ", "Bright and comfortable": "شوخ اور آرام دہ", "Colourful traditional attire": "رنگین روایتی لباس",
  "Comfortable and colourful": "آرام دہ اور رنگین", "Every colour you own": "آپ کے پاس جو بھی رنگ ہیں", "Formal evening wear": "رسمی شام کا لباس", "Formal traditional attire": "رسمی روایتی لباس",
  "Ivory, blush or soft pastels": "آئیوری، گلابی یا ہلکے رنگ", "Ivory, champagne or soft pastels": "آئیوری، شیمپین یا ہلکے رنگ", "Ivory, gold or soft pastels": "آئیوری، سنہرا یا ہلکے رنگ",
  "Ivory, red or soft gold": "آئیوری، سرخ یا ہلکا سنہرا", "Ivory, red or soft pastels": "آئیوری، سرخ یا ہلکے رنگ", "Jewel tones and bright traditional wear": "جواہراتی رنگ اور شوخ روایتی لباس",
  "Jewel tones or traditional attire": "جواہراتی رنگ یا روایتی لباس", "Mustard, pink and green": "سرسوں، گلابی اور سبز", "Mustard, yellow or ivory": "سرسوں، پیلا یا آئیوری",
  "Yellow and marigold": "پیلا اور گیندے کا رنگ", "Yellow and saffron": "پیلا اور زعفرانی", "Yellow, marigold or ivory": "پیلا، گیندا یا آئیوری", "Yellow, saffron or ivory": "پیلا، زعفرانی یا آئیوری",
  "Yellow, saffron or marigold": "پیلا، زعفرانی یا گیندا",

  // Weddings: event lines
  "A dinner by the lotus pool to welcome the new couple.": "نئے جوڑے کے استقبال میں کنول کے تالاب کے کنارے عشائیہ۔", "Dinner by the lotus pool to welcome the new couple.": "نئے جوڑے کے استقبال میں کنول کے تالاب کے کنارے عشائیہ۔",
  "A graceful reception.": "ایک باوقار استقبالیہ۔", "A joyful pre-wedding gathering.": "شادی سے پہلے کی ایک خوشگوار محفل۔", "A serene ceremony with family.": "خاندان کے ساتھ ایک پرسکون تقریب۔",
  "An intimate musical evening.": "موسیقی کی ایک گھریلو شام۔", "An evening of ubtan, marigolds and the bride's closest friends.": "ابٹن، گیندے کے پھول اور دلہن کی قریبی سہیلیوں کی شام۔",
  "Dholki, henna and dancing under the garlands.": "ہاروں کے نیچے ڈھولکی، مہندی اور رقص۔", "Dinner under fairy lights to welcome the new couple.": "نئے جوڑے کے استقبال میں جگمگاتی روشنیوں تلے عشائیہ۔",
  "Dinner under the fairy lights by the river.": "دریا کنارے جگمگاتی روشنیوں تلے عشائیہ۔", "Dinner under the fairy lights to welcome the new couple.": "نئے جوڑے کے استقبال میں جگمگاتی روشنیوں تلے عشائیہ۔",
  "Henna, dhol and a dance-off between the two families.": "مہندی، ڈھول اور دونوں خاندانوں کے درمیان رقص کا مقابلہ۔", "Henna, dhol and dancing under strings of lights.": "روشنیوں کی لڑیوں تلے مہندی، ڈھول اور رقص۔",
  "Henna, dholki and dancing under the canopy.": "شامیانے تلے مہندی، ڈھولکی اور رقص۔", "Henna, dholki and songs for the bride.": "دلہن کے لیے مہندی، ڈھولکی اور گیت۔", "Music, dhol and henna festivities.": "موسیقی، ڈھول اور مہندی کی رونقیں۔",
  "Songs, tappay and the first beat of the dholak.": "گیت، ٹپے اور ڈھولک کی پہلی تھاپ۔", "Tappay, dholak and the whole mohalla singing along.": "ٹپے، ڈھولک اور سارا محلہ ساتھ گاتا ہوا۔",
  "Tappay, laughter and the first beat of the dholak.": "ٹپے، قہقہے اور ڈھولک کی پہلی تھاپ۔", "The first beats of the dholak, at home with family.": "گھر میں خاندان کے ساتھ ڈھولک کی پہلی تھاپ۔",
  "The groom arrives on a white horse with the band.": "دولہا سفید گھوڑے پر بینڈ باجے کے ساتھ آتا ہے۔", "The groom arrives on a white horse with the full band.": "دولہا سفید گھوڑے پر پورے بینڈ باجے کے ساتھ آتا ہے۔",
  "The groom arrives to dhol and a shower of rose petals.": "دولہا ڈھول کی تھاپ اور گلاب کی پتیوں کی بارش میں آتا ہے۔", "The groom arrives with drums, torches and fireworks.": "دولہا ڈھول، مشعلوں اور آتش بازی کے ساتھ آتا ہے۔",
  "The groom arrives with torches, dhol and fireworks.": "دولہا مشعلوں، ڈھول اور آتش بازی کے ساتھ آتا ہے۔", "The main wedding celebration.": "شادی کی مرکزی تقریب۔",
  "The Nikah among family, flowers and duas.": "خاندان، پھولوں اور دعاؤں کے درمیان نکاح۔", "The Nikah beneath a canopy of jasmine and lanterns.": "چنبیلی اور قندیلوں کے سائبان تلے نکاح۔",
  "The Nikah beneath a canopy of roses.": "گلابوں کے سائبان تلے نکاح۔", "The Nikah, among family and duas.": "خاندان اور دعاؤں کے درمیان نکاح۔", "The Nikah, with family and duas.": "خاندان اور دعاؤں کے ساتھ نکاح۔",
  "Ubtan, laughter and the bride's best friends.": "ابٹن، قہقہے اور دلہن کی پکی سہیلیاں۔", "Ubtan, marigolds and close friends.": "ابٹن، گیندے کے پھول اور قریبی دوست۔",
  "Ubtan, marigolds and diyas for the bride.": "دلہن کے لیے ابٹن، گیندے کے پھول اور دیے۔", "Ubtan, marigolds and the bride's closest friends.": "ابٹن، گیندے کے پھول اور دلہن کی قریبی سہیلیاں۔",

  // Weddings: introductions and stories
  "Like henna that deepens with time, may this bond grow richer every day. Areeb and Mahnoor invite you to share in their celebrations.": "جیسے مہندی وقت کے ساتھ گہری ہوتی ہے، ویسے ہی یہ رشتہ ہر دن گہرا ہو۔ اریب اور ماہنور آپ کو اپنی خوشیوں میں شریک ہونے کی دعوت دیتے ہیں۔",
  "Load up the dhol, the mithai and the whole khandaan. Zavian and Inaya are getting married, and the shaadi wagon has a seat with your name on it.": "ڈھول، مٹھائی اور سارا خاندان ساتھ لے لیں۔ زاویان اور عنایہ کی شادی ہو رہی ہے، اور شادی کی گاڑی میں آپ کے نام کی ایک نشست ہے۔",
  "Every road in this city has led us here. Shahveer and Eshal invite you to follow the map through their wedding celebrations.": "اس شہر کی ہر سڑک ہمیں یہاں تک لائی ہے۔ شاہویر اور ایشل آپ کو نقشے کے ساتھ اپنی شادی کی تقریبات تک آنے کی دعوت دیتے ہیں۔",
  "Under the same moon, two families become one. Daniyal and Hania invite you to light up these nights with them.": "ایک ہی چاند تلے دو خاندان ایک ہو رہے ہیں۔ دانیال اور ہانیہ آپ کو ان راتوں کو روشن کرنے کی دعوت دیتے ہیں۔",
  "Together with their families, Rayyan and Zara invite you to celebrate the beginning of their new journey.": "اپنے خاندانوں کے ساتھ، ریان اور زارا آپ کو اپنے نئے سفر کے آغاز کی خوشی میں شرکت کی دعوت دیتے ہیں۔",
  "A cousin's Mehndi, Karachi": "ایک کزن کی مہندی، کراچی", "An evening walk at Sea View": "سی ویو پر شام کی سیر", "The book fair at Frere Hall": "فریئر ہال کا کتاب میلہ",
  "A qawwali night, the Walled City": "قوالی کی رات، اندرون شہر", "Chand Raat, Anarkali": "چاند رات، انارکلی", "Raja Bazaar, Rawalpindi": "راجہ بازار، راولپنڈی",
  "By the old fort": "پرانے قلعے کے پاس", "The bridge over the river": "دریا کا پل", "The lake pavilion": "جھیل کا بارہ دری", "The clock tower": "گھنٹہ گھر",
  "She had henna on both hands and a paisley drawn for luck. He was the one at the dholki who couldn't stop smiling.": "اس کے دونوں ہاتھوں پر مہندی تھی اور قسمت کے لیے ایک بوٹا بنا تھا۔ وہ ڈھولکی پر وہی تھا جس کی مسکراہٹ رکتی نہ تھی۔",
  "He found the book she had been searching for all afternoon, and wrote one line inside it. She still keeps it.": "اس نے وہ کتاب ڈھونڈ نکالی جو وہ ساری دوپہر تلاش کر رہی تھی، اور اس میں ایک سطر لکھ دی۔ وہ آج بھی اسے سنبھالے ہوئے ہے۔",
  "With the waves loud enough to hide his nerves, he asked. Her answer was a single word: haan.": "لہروں کے شور میں اس کی گھبراہٹ چھپ گئی، اور اس نے پوچھ لیا۔ جواب ایک لفظ تھا: ہاں۔",
  "Two families met over mithai and chai, and a date was set in henna-red ink.": "دو خاندان مٹھائی اور چائے پر ملے، اور مہندی رنگ سیاہی سے تاریخ طے ہو گئی۔",
  "Under a sky full of stars, a single conversation lasted until the last verse was sung.": "تاروں بھرے آسمان تلے، ایک ہی گفتگو آخری مصرعے تک چلتی رہی۔",
  "In the crowd of bangle stalls she dropped a handful of glass bangles. He caught two, and kept talking long after he had handed them back.": "چوڑیوں کے ہجوم میں اس کے ہاتھ سے کانچ کی چوڑیاں گر گئیں۔ اس نے دو پکڑ لیں، اور لوٹانے کے بعد بھی دیر تک باتیں کرتا رہا۔",
  "On a cold, clear night in the hills, he asked. She said yes before he could finish.": "پہاڑوں کی ایک ٹھنڈی، صاف رات میں اس نے پوچھا۔ اس کی بات پوری ہونے سے پہلے ہی جواب ہاں تھا۔",
  "Two families sat together over chai, and the first lantern of this story was lit.": "دو خاندان چائے پر بیٹھے، اور اس کہانی کا پہلا چراغ روشن ہوا۔",
  "Lost on a school trip, she asked the only other person looking at a map. He was lost too.": "اسکول کے ایک سفر میں راستہ بھٹک کر اس نے نقشہ دیکھتے واحد شخص سے پوچھا۔ وہ بھی راستہ بھولا ہوا تھا۔",
  "Their first walk together, from one side of the river to the other and back again, twice.": "ان کی پہلی سیر، دریا کے ایک کنارے سے دوسرے تک اور واپس، دو بار۔",
  "At sunset, with ducks as witnesses, he unfolded a hand-drawn map that ended in a question.": "غروبِ آفتاب کے وقت، بطخوں کی موجودگی میں، اس نے ہاتھ سے بنا ایک نقشہ کھولا جس کے آخر میں ایک سوال تھا۔",
  "The families met where the city keeps its time, and set the date.": "خاندان وہاں ملے جہاں شہر اپنا وقت رکھتا ہے، اور تاریخ طے ہو گئی۔",
  "A family trip, a flat tyre and four hours at a roadside dhaba. The best chai either of them had ever tasted.": "ایک خاندانی سفر، پنکچر ٹائر اور سڑک کنارے ڈھابے پر چار گھنٹے۔ دونوں کی زندگی کی بہترین چائے۔",
  "Two people, one last plate of chana chaat. He let her have it. She never let him forget it.": "دو لوگ، چنا چاٹ کی آخری پلیٹ۔ اس نے وہ اسے دے دی۔ اس نے یہ بات کبھی بھولنے نہ دی۔",
  "Mist, pine trees and a ring hidden in a box of patties. Yes, she said, before he had finished chewing.": "دھند، چیڑ کے درخت اور پیٹیز کے ڈبے میں چھپی انگوٹھی۔ اس کے نوالہ ختم کرنے سے پہلے ہی اس نے ہاں کہہ دی۔",
  "Both families, one table, far too much biryani, and a date was fixed.": "دونوں خاندان، ایک میز، ڈھیر ساری بریانی، اور تاریخ پکی ہو گئی۔",
  "A simple introduction turned into a beautiful friendship.": "ایک سادہ سا تعارف ایک خوبصورت دوستی بن گیا۔", "Somewhere between conversations and shared dreams, they became closer.": "باتوں اور مشترکہ خوابوں کے بیچ کہیں وہ ایک دوسرے کے قریب آ گئے۔",
  "A memorable journey made them realise they wanted to build a future together.": "ایک یادگار سفر نے انہیں احساس دلایا کہ وہ مل کر مستقبل بنانا چاہتے ہیں۔", "Two families came together, and a beautiful new chapter began.": "دو خاندان ایک ہوئے، اور ایک خوبصورت نیا باب شروع ہوا۔",
  "The Malik house": "ملک ہاؤس", "The Hassan residence, Model Town, Lahore": "حسن رہائش گاہ، ماڈل ٹاؤن، لاہور", "The Qamar house, Bahria Town, Rawalpindi": "قمر ہاؤس، بحریہ ٹاؤن، راولپنڈی",
  "The Rauf house, Satellite Town, Rawalpindi": "رؤف ہاؤس، سیٹلائٹ ٹاؤن، راولپنڈی", "The Saeed residence, DHA, Karachi": "سعید رہائش گاہ، ڈی ایچ اے، کراچی", "The Malik house, Gulberg, Lahore": "ملک ہاؤس، گلبرگ، لاہور",
};

import { createContext, useContext, useState } from "react";

const LangContext = createContext(null);

export const STR = {
  mn: {
    hero: {
      badge: "Малатанг · Улаанбаатар",
      line1: "Хамгийн шилдэг малатанг",
      line2a: "шөл ",
      line2b: "УБ хотод.",
      sub: "Орцоо сонго, шөлөө сонго, жингээр төл. Пис Авеню дээрх жинхэнэ Хятад малатанг — сууж идэх эсвэл авч явах.",
      preorder: "Урьдчилан захиалах",
      call: "9449 1913 залгах",
      reviews: "5.0 · 14 Google сэтгэгдэл",
      price: "₮20,000–30,000 / хүн",
      scroll: "Доош",
    },
    marquee: [
      "Янгуофү Малатанг",
      "УБ-ын шилдэг шөл",
      "Жинхэнэ Хятад амт",
      "Пис Авеню",
      "22:00 хүртэл нээлттэй",
      "Сууж идэх · Авч явах",
    ],
    manifesto: {
      eyebrow: "Малатангийн ёслол",
      h2: "Гурван үе. Нэг төгс аяга.",
      chapters: [
        {
          numeral: "I",
          title: "Сонголт",
          body: "Тавиурыг дагуулан өөрийн аягаа бэлдээрэй — шинэхэн ногоо, гоймон, тофу, мөөг, бөөрөнхий мах, зүсэм мах. Аяга бүр таны өөрийнх; хоёр ижил аяга байдаггүй.",
        },
        {
          numeral: "II",
          title: "Шөл",
          body: "Удаан буцалгасан, үнэртэй, зориудаар халуун цочроом — эсвэл таны хүсэлтээр зөөлөн. Таны сонголт шууд тогоонд орж, зочдын УБ-ын шилдэг гэж нэрлэдэг шөл болж гарч ирнэ.",
        },
        {
          numeral: "III",
          title: "Жин",
          body: "Аягыг жинлэж, жингээр нь төлөөд, уурласан халууныг нь ширээн дээрээ хүлээн авна. Бүрэн дүүрэн хоол хүн бүрт ₮20,000–30,000 — хямд бөгөөд амттай, яг зочдын хэлдгээр.",
        },
      ],
      priceCaption: "хүн бүрт · зочдын мэдээлэл",
    },
    menu: {
      eyebrow: "Цэс ба үнэ",
      h2: "Аягаа бэлд. Жингээр төл.",
      stats: [
        { label: "5.0 үнэлгээ", sub: "14 Google сэтгэгдэл" },
        { label: "Өдөр бүр", sub: "22:00 хүртэл" },
        { label: "Авч явах", sub: "бэлэн байна" },
        { label: "Халуун ногоо", sub: "зөөлнөөс цочроом хүртэл" },
      ],
      categories: [
        { name: "Шөл", items: "Онцлох халуун · зөөлөн · өнөөдрийн тогоог дэлгүүрт асуугаарай" },
        { name: "Гоймон", items: "Шилэн гоймон · бэлэн гоймон · будаан гоймон" },
        { name: "Тавиураас", items: "Улирлын ногоо · тофу · мөөг · лотос үндэс" },
        { name: "Мах", items: "Зүсэм мах · бөөрөнхий мах · загасан тофу · хиам" },
      ],
      noteA: "Бүх зүйл жингээр үнэлэгддэг — бүрэн хоол ихэвчлэн хүн бүрт ₮20,000–30,000 болдог. Өнөөдрийн сонголтыг ",
      noteB: " руу залгаж асуугаарай.",
    },
    reviews: {
      caption: "14 Google сэтгэгдэл · бүгд 5 од",
      details: ["Оройн хоол · Google сэтгэгдэл", "Google сэтгэгдэл", "Google сэтгэгдэл"],
    },
    booking: {
      eyebrow: "Урьдчилан захиалга",
      h2a: "Хүлээлтгүй.",
      h2b: "Бид бэлдчихье.",
      bodyA: "Хэзээ ирэх эсвэл хэзээ авахаа хэлээрэй. Бид утсаар баталгаажуулна — эсвэл шууд ",
      bodyB: " руу залгаарай.",
      namePh: "Таны нэр",
      phonePh: "Утасны дугаар",
      guestsPh: "Зочдын тоо",
      notePh: "Өөр хүсэлт? (халуун ногоо, харшил...)",
      types: { takeaway: "Авч явах", "dine-in": "Сууж идэх" },
      submit: "Захиалга илгээх",
      sending: "Илгээж байна...",
      toastSuccess: "Захиалга хүлээн авлаа! Бид утсаар баталгаажуулна.",
      toastError: "Алдаа гарлаа — 9449 1913 руу залгана уу.",
      toastInvalid: "Нэр болон утасны дугаараа оруулна уу.",
    },
    location: {
      eyebrow: "Байршил",
      h2: "Пис Авеню дээр, орой хүртэл.",
      facts: [
        { label: "Хаяг", value: "Пис Авеню, БГД - 2-р хороо, Улаанбаатар 16050" },
        { label: "Цаг", value: "Өдөр бүр · 22:00 хүртэл" },
        { label: "Утас", value: "9449 1913" },
        { label: "Плюс код", value: "WV7P+XH Улаанбаатар" },
      ],
      directions: "Зам харах",
      footerRight: "Сууж идэх · Авч явах · ₮20,000–30,000 / хүн",
    },
    bar: { call: "Залгах", whatsapp: "WhatsApp", preorder: "Захиалах", directions: "Зам" },
  },
  en: {
    hero: {
      badge: "Malatang · Ulaanbaatar",
      line1: "The best malatang",
      line2a: "soup ",
      line2b: "in UB.",
      sub: "Pick your ingredients, choose your broth, pay by weight. Authentic Chinese malatang on Peace Avenue — dine in or take away.",
      preorder: "Pre-order now",
      call: "Call 9449 1913",
      reviews: "5.0 · 14 Google reviews",
      price: "₮20,000–30,000 per person",
      scroll: "Scroll",
    },
    marquee: [
      "Yangguofu Malatang",
      "Best soup in UB",
      "Authentic Chinese",
      "Peace Avenue",
      "Open till 10 PM",
      "Dine-in · Takeaway",
    ],
    manifesto: {
      eyebrow: "The Malatang Ritual",
      h2: "Three movements. One perfect bowl.",
      chapters: [
        {
          numeral: "I",
          title: "The Pick",
          body: "Walk the counter and build your own bowl — fresh vegetables, noodles, tofu, mushrooms, meatballs and sliced meats. Every bowl is yours alone; no two are ever the same.",
        },
        {
          numeral: "II",
          title: "The Broth",
          body: "Slow-simmered, fragrant and unapologetically numbing-spicy — or mild, if you prefer. Your picks go straight into the pot and come out as the soup reviewers call the best in UB.",
        },
        {
          numeral: "III",
          title: "The Scale",
          body: "Your bowl is weighed, you pay by weight, and it arrives at your table steaming. A full, generous meal lands at ₮20,000–30,000 per person — cheap and delicious, exactly as our guests say.",
        },
      ],
      priceCaption: "per person · reported by guests",
    },
    menu: {
      eyebrow: "Menu & Prices",
      h2: "Build your bowl. Pay by weight.",
      stats: [
        { label: "5.0 rated", sub: "14 Google reviews" },
        { label: "Open daily", sub: "until 10 PM" },
        { label: "Takeaway", sub: "ready to go" },
        { label: "Your spice", sub: "mild to numbing" },
      ],
      categories: [
        { name: "Broths", items: "Signature spicy · mild · ask in store for today's pots" },
        { name: "Noodles", items: "Glass noodles · instant noodles · rice noodles" },
        { name: "From the counter", items: "Seasonal vegetables · tofu · mushrooms · lotus root" },
        { name: "Proteins", items: "Sliced meats · meatballs · fish tofu · sausages" },
      ],
      noteA: "Everything is priced by weight — a full meal typically lands between ₮20,000–30,000 per person. Call ",
      noteB: " for today's selection.",
    },
    reviews: {
      caption: "14 Google reviews · every one 5 stars",
      details: ["Dinner · Google review", "Google review", "Google review"],
    },
    booking: {
      eyebrow: "Pre-order & Book",
      h2a: "Skip the wait.",
      h2b: "We'll have it ready.",
      bodyA: "Tell us when you're coming or when you'd like to pick up. We'll confirm by phone — or just call us directly at ",
      bodyB: ".",
      namePh: "Your name",
      phonePh: "Phone number",
      guestsPh: "Guests",
      notePh: "Anything else? (spice level, allergies...)",
      types: { takeaway: "takeaway", "dine-in": "dine-in" },
      submit: "Send pre-order",
      sending: "Sending...",
      toastSuccess: "Order received! We'll call you to confirm.",
      toastError: "Something went wrong — please call 9449 1913 instead.",
      toastInvalid: "Please add your name and phone number.",
    },
    location: {
      eyebrow: "Find Us",
      h2: "On Peace Avenue, till late.",
      facts: [
        { label: "Address", value: "Peace Avenue, BGD - 2 khoroo, Ulaanbaatar 16050" },
        { label: "Hours", value: "Open daily · Closes 10 PM" },
        { label: "Phone", value: "9449 1913" },
        { label: "Plus code", value: "WV7P+XH Ulaanbaatar" },
      ],
      directions: "Get directions",
      footerRight: "Dine-in · Takeaway · ₮20,000–30,000 per person",
    },
    bar: { call: "Call", whatsapp: "WhatsApp", preorder: "Pre-order", directions: "Directions" },
  },
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState("mn");
  return (
    <LangContext.Provider value={{ lang, setLang, t: STR[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);

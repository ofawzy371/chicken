/* أسعار المحل — بيتغير الرقم بس، والشكل ثابت */
window.PRICES = {
  v: 1,
  shop: {
    name: "فراخ طازة",
    tagline: "فراخ وقطع طازة كل يوم · اختار الأصناف والأوردر يوصلك على واتساب",
    phone: "201204392309",
    note: "الأسعار بالكيلو وبالجنيه. بنأكد الأوردر والأسعار على واتساب قبل التحضير."
  },
  cats: [
    {
      id: "c1",
      name: "الفراخ والقطع",
      items: [
        { id: "whole",    name: "فرخة كاملة",            unit: "كيلو", price: 85.00,  on: true, note: "مذبوحة ومجهزة" },
        { id: "thighs",   name: "أوراك",                  unit: "كيلو", price: 95.00,  on: true, note: "" },
        { id: "boneless", name: "مخلية",                  unit: "كيلو", price: 165.00, on: true, note: "من غير عظم" },
        { id: "pane",     name: "بانيه",                  unit: "كيلو", price: 190.00, on: true, note: "مخلية ومقطعة" },
        { id: "liver",    name: "كبدة",                   unit: "كيلو", price: 75.00,  on: true, note: "" },
        { id: "gizzards", name: "قوانص",                  unit: "كيلو", price: 65.00,  on: true, note: "" }
      ]
    },
    {
      id: "c2",
      name: "خدمات التجهيز",
      items: [
        { id: "clean",  name: "تنظيف وتجهيز",        unit: "كيلو", price: 10.00, on: true, note: "شيل الريش والتنظيف" },
        { id: "debone", name: "تخليع (شيل العظم)",   unit: "كيلو", price: 25.00, on: true, note: "على الفرخة الكاملة" }
      ]
    }
  ]
};

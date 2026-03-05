let firstCity = document.querySelector(".firstCity");
let secondCity = document.querySelector(".secondCity");
let firstImg = document.querySelector(" .firstImg");
let secImg = document.querySelector(".secImg");
let alter = document.querySelector(".alter");
let btn = document.querySelector("button");
let transfer = document.querySelector(".transfer");
let defaultNum = document.querySelector(".num");

const COUNTRY_NAMES = {
  AED: "United Arab Emirates Dirham",
  AFN: "Afghan Afghani",
  ALL: "Albanian Lek",
  AMD: "Armenian Dram",
  ANG: "Dutch Guilders",
  AOA: "Angolan Kwanza",
  ARS: "Argentine Peso",
  AUD: "Australian Dollar",
  AWG: "Aruban Florin",
  AZN: "Azerbaijani Manat",
  BAM: "Bosnia-Herzegovina Convertible Mark",
  BBD: "Barbadian Dollar",
  BDT: "Bangladeshi Taka",
  BGN: "Bulgarian Lev",
  BHD: "Bahraini Dinar",
  BIF: "Burundian Franc",
  BMD: "Bermudian Dollar",
  BND: "Bruneian Dollar",
  BOB: "Bolivian Boliviano",
  BRL: "Brazilian Real",
  BSD: "Bahamian Dollar",
  BTN: "Bhutanese Ngultrum",
  BWP: "Botswanan Pula",
  BZD: "Belizean Dollar",
  CAD: "Canadian Dollar",
  CDF: "Congolese Franc",
  CHF: "Swiss Franc",
  CLF: "Chilean Unit of Account UF",
  CLP: "Chilean Peso",
  CNH: "Chinese Yuan Offshore",
  CNY: "Chinese Yuan",
  COP: "Colombian Peso",
  CUP: "Cuban Peso",
  CVE: "Cape Verdean Escudo",
  CZK: "Czech Republic Koruna",
  DJF: "Djiboutian Franc",
  DKK: "Danish Krone",
  DOP: "Dominican Peso",
  DZD: "Algerian Dinar",
  EGP: "Egyptian Pound",
  ERN: "Eritrean Nakfa",
  ETB: "Ethiopian Birr",
  EUR: "Euro",
  FJD: "Fijian Dollar",
  FKP: "Falkland Islands Pound",
  GBP: "British Pound Sterling",
  GEL: "Georgian Lari",
  GHS: "Ghanaian Cedi",
  GIP: "Gibraltar Pound",
  GMD: "Gambian Dalasi",
  GNF: "Guinean Franc",
  GTQ: "Guatemalan Quetzal",
  GYD: "Guyanaese Dollar",
  HKD: "Hong Kong Dollar",
  HNL: "Honduran Lempira",
  HRK: "Croatian Kuna",
  HTG: "Haitian Gourde",
  HUF: "Hungarian Forint",
  IDR: "Indonesian Rupiah",
  ILS: "Israeli New Sheqel",
  INR: "Indian Rupee",
  IQD: "Iraqi Dinar",
  IRR: "Iranian Rial",
  ISK: "Icelandic Krona",
  JMD: "Jamaican Dollar",
  JOD: "Jordanian Dinar",
  JPY: "Japanese Yen",
  KES: "Kenyan Shilling",
  KGS: "Kyrgystani Som",
  KHR: "Cambodian Riel",
  KMF: "Comorian Franc",
  KPW: "North Korean Won",
  KRW: "South Korean Won",
  KWD: "Kuwaiti Dinar",
  KYD: "Caymanian Dollar",
  KZT: "Kazakhstani Tenge",
  LAK: "Laotian Kip",
  LBP: "Lebanese Pound",
  LKR: "Sri Lankan Rupee",
  LRD: "Liberian Dollar",
  LSL: "Basotho Maloti",
  LYD: "Libyan Dinar",
  MAD: "Moroccan Dirham",
  MDL: "Moldovan Leu",
  MGA: "Malagasy Ariary",
  MKD: "Macedonian Denar",
  MMK: "Myanma Kyat",
  MNT: "Mongolian Tugrik",
  MOP: "Macanese Pataca",
  MRU: "Mauritanian Ouguiya",
  MUR: "Mauritian Rupee",
  MVR: "Maldivian Rufiyaa",
  MWK: "Malawian Kwacha",
  MXN: "Mexican Peso",
  MYR: "Malaysian Ringgit",
  MZN: "Mozambican Metical",
  NAD: "Namibian Dollar",
  NGN: "Nigerian Naira",
  NOK: "Norwegian Krone",
  NPR: "Nepalese Rupee",
  NZD: "New Zealand Dollar",
  OMR: "Omani Rial",
  PAB: "Panamanian Balboa",
  PEN: "Peruvian Nuevo Sol",
  PGK: "Papua New Guinean Kina",
  PHP: "Philippine Peso",
  PKR: "Pakistani Rupee",
  PLN: "Polish Zloty",
  PYG: "Paraguayan Guarani",
  QAR: "Qatari Rial",
  RON: "Romanian Leu",
  RSD: "Serbian Dinar",
  RUB: "Russian Ruble",
  RWF: "Rwandan Franc",
  SAR: "Saudi Arabian Riyal",
  SCR: "Seychellois Rupee",
  SDG: "Sudanese Pound",
  SEK: "Swedish Krona",
  SGD: "Singapore Dollar",
  SHP: "Saint Helena Pound",
  SLL: "Sierra Leonean Leone",
  SOS: "Somali Shilling",
  SRD: "Surinamese Dollar",
  SYP: "Syrian Pound",
  SZL: "Swazi Emalangeni",
  THB: "Thai Baht",
  TJS: "Tajikistani Somoni",
  TMT: "Turkmenistani Manat",
  TND: "Tunisian Dinar",
  TOP: "Tongan Pa'anga",
  TRY: "Turkish Lira",
  TTD: "Trinidad and Tobago Dollar",
  TWD: "Taiwan New Dollar",
  TZS: "Tanzanian Shilling",
  UAH: "Ukrainian Hryvnia",
  UGX: "Ugandan Shilling",
  USD: "United States Dollar",
  UYU: "Uruguayan Peso",
  UZS: "Uzbekistan Som",
  VND: "Vietnamese Dong",
  VUV: "Ni-Vanuatu Vatu",
  WST: "Samoan Tala",
  XAF: "CFA Franc BEAC",
  XCD: "East Caribbean Dollar",
  XDR: "Special Drawing Rights",
  XOF: "CFA Franc BCEAO",
  XPF: "CFP Franc",
  YER: "Yemeni Rial",
  ZAR: "South African Rand",
  ZMW: "Zambian Kwacha",
};

for (let key in COUNTRY_NAMES) {
  // console.log(key.slice(0, 2));
  // console.log(`${key} || ${COUNTRY_NAMES[key]}`);

  let content = `
      <option value="">${key} || ${COUNTRY_NAMES[key]}</option>
  `;
  firstCity.innerHTML += content;
  secondCity.innerHTML += content;

  firstCity.addEventListener("click", () => {
    if (
      `${key} || ${COUNTRY_NAMES[key]}` ==
      firstCity.options[firstCity.selectedIndex].innerHTML
    ) {
      // firstImg.setAttribute("src",`https://flagsapi.com/${key.slice(0, 2)}/shiny/32.png`)
      firstImg.src = `https://flagsapi.com/${key.slice(0, 2)}/shiny/32.png`;
    }
  });

  secondCity.addEventListener("click", () => {
    if (
      `${key} || ${COUNTRY_NAMES[key]}` ==
      secondCity.options[secondCity.selectedIndex].innerHTML
    ) {
      // secImg.setAttribute("src",`https://flagsapi.com/${key.slice(0, 2)}/shiny/32.png`)
      secImg.src = `https://flagsapi.com/${key.slice(0, 2)}/shiny/32.png`;
    }
  });
}

alter.addEventListener("click", () => {
  alterImg();
  alterFlag();
});

async function alterImg() {
  let container = firstCity.options[firstCity.selectedIndex];
  firstCity.options[firstCity.selectedIndex] =
    secondCity.options[secondCity.selectedIndex];
  secondCity.options[secondCity.selectedIndex] = container;
}
async function alterFlag() {
  let container = firstImg.attributes.src.nodeValue;
  firstImg.attributes.src.nodeValue = secImg.attributes.src.nodeValue;
  secImg.attributes.src.nodeValue = container;

  console.log(firstImg.attributes.src.nodeValue);
  console.log(firstImg.value);
}

fetch("https://v6.exchangerate-api.com/v6/c4533a792bf249b3f9582686/latest/USD")
  .then((request) => request.json())
  .then((data) => {
    // console.log(data.conversion_rates);

    btn.addEventListener("click", () => {
      // Get selected codes (first 3 letters of option text)
      let abbrev1 = firstCity.options[firstCity.selectedIndex].innerHTML.slice(
        0,
        3,
      );
      let abbrev2 = secondCity.options[
        secondCity.selectedIndex
      ].innerHTML.slice(0, 3);

      // Get their conversion rates relative to USD
      let value1 = data.conversion_rates[abbrev1];
      let value2 = data.conversion_rates[abbrev2];
      let content;
      if (value1 && value2 && defaultNum.value !== "") {
        // Convert
        let all = ((value2 / value1) * defaultNum.value).toFixed(2);

        content = `${defaultNum.value} ${abbrev1} = ${all} ${abbrev2}`;
        // console.log(content);
        transfer.innerHTML = content;
      } else if (value1 && value2 && defaultNum.value == "") {
        // console.log((value2 / value1).toFixed(2));
        content = `1 ${abbrev1} = ${(value2 / value1).toFixed(2)} ${abbrev2}`;
        transfer.innerHTML = content;
      } else {
        transfer.innerHTML = "Invalid currency selection.";
      }
    });
  });

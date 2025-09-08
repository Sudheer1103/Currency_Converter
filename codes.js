const countryList = {
  AED: "AE", // UAE Dirham
  AFN: "AF", // Afghanistan Afghani
  ALL: "AL", // Albania Lek
  AMD: "AM", // Armenia Dram
  ANG: "CW", // Netherlands Antillean Guilder (Curaçao/Sint Maarten)
  AOA: "AO", // Angola Kwanza
  ARS: "AR", // Argentina Peso
  AUD: "AU", // Australia Dollar
  AWG: "AW", // Aruba Florin
  AZN: "AZ", // Azerbaijan Manat
  BAM: "BA", // Bosnia Convertible Mark
  BBD: "BB", // Barbados Dollar
  BDT: "BD", // Bangladesh Taka
  BGN: "BG", // Bulgaria Lev
  BHD: "BH", // Bahrain Dinar
  BIF: "BI", // Burundi Franc
  BMD: "BM", // Bermuda Dollar
  BND: "BN", // Brunei Dollar
  BOB: "BO", // Bolivia Boliviano
  BRL: "BR", // Brazil Real
  BSD: "BS", // Bahamas Dollar
  BTN: "BT", // Bhutan Ngultrum
  BWP: "BW", // Botswana Pula
  BYN: "BY", // Belarus Ruble (NEW, replaces BYR)
  BZD: "BZ", // Belize Dollar
  CAD: "CA", // Canada Dollar
  CDF: "CD", // Congo Franc
  CHF: "CH", // Switzerland Franc
  CLP: "CL", // Chile Peso
  CNY: "CN", // China Yuan
  COP: "CO", // Colombia Peso
  CRC: "CR", // Costa Rica Colon
  CUP: "CU", // Cuba Peso
  CVE: "CV", // Cape Verde Escudo
  CZK: "CZ", // Czech Koruna
  DJF: "DJ", // Djibouti Franc
  DKK: "DK", // Denmark Krone
  DOP: "DO", // Dominican Peso
  DZD: "DZ", // Algeria Dinar
  EGP: "EG", // Egypt Pound
  ERN: "ER", // Eritrea Nakfa
  ETB: "ET", // Ethiopia Birr
  EUR: "EU", // Eurozone
  FJD: "FJ", // Fiji Dollar
  FKP: "FK", // Falkland Islands Pound
  GBP: "GB", // British Pound
  GEL: "GE", // Georgia Lari
  GHS: "GH", // Ghana Cedi
  GIP: "GI", // Gibraltar Pound
  GMD: "GM", // Gambia Dalasi
  GNF: "GN", // Guinea Franc
  GTQ: "GT", // Guatemala Quetzal
  GYD: "GY", // Guyana Dollar
  HKD: "HK", // Hong Kong Dollar
  HNL: "HN", // Honduras Lempira
  HRK: "HR", // Croatia Kuna (⚠️ HRK was replaced by EUR in 2023, but still may appear historically)
  HTG: "HT", // Haiti Gourde
  HUF: "HU", // Hungary Forint
  IDR: "ID", // Indonesia Rupiah
  ILS: "IL", // Israel Shekel
  INR: "IN", // India Rupee
  IQD: "IQ", // Iraq Dinar
  IRR: "IR", // Iran Rial
  ISK: "IS", // Iceland Krona
  JMD: "JM", // Jamaica Dollar
  JOD: "JO", // Jordan Dinar
  JPY: "JP", // Japan Yen
  KES: "KE", // Kenya Shilling
  KGS: "KG", // Kyrgyzstan Som
  KHR: "KH", // Cambodia Riel
  KMF: "KM", // Comoros Franc
  KPW: "KP", // North Korea Won
  KRW: "KR", // South Korea Won
  KWD: "KW", // Kuwait Dinar
  KYD: "KY", // Cayman Islands Dollar
  KZT: "KZ", // Kazakhstan Tenge
  LAK: "LA", // Laos Kip
  LBP: "LB", // Lebanon Pound
  LKR: "LK", // Sri Lanka Rupee
  LRD: "LR", // Liberia Dollar
  LSL: "LS", // Lesotho Loti
  LYD: "LY", // Libya Dinar
  MAD: "MA", // Morocco Dirham
  MDL: "MD", // Moldova Leu
  MGA: "MG", // Madagascar Ariary
  MKD: "MK", // North Macedonia Denar
  MMK: "MM", // Myanmar Kyat
  MNT: "MN", // Mongolia Tugrik
  MOP: "MO", // Macau Pataca
  MRU: "MR", // Mauritania Ouguiya (NEW, replaces MRO)
  MUR: "MU", // Mauritius Rupee
  MVR: "MV", // Maldives Rufiyaa
  MWK: "MW", // Malawi Kwacha
  MXN: "MX", // Mexico Peso
  MYR: "MY", // Malaysia Ringgit
  MZN: "MZ", // Mozambique Metical
  NAD: "NA", // Namibia Dollar
  NGN: "NG", // Nigeria Naira
  NIO: "NI", // Nicaragua Cordoba
  NOK: "NO", // Norway Krone
  NPR: "NP", // Nepal Rupee
  NZD: "NZ", // New Zealand Dollar
  OMR: "OM", // Oman Rial
  PAB: "PA", // Panama Balboa
  PEN: "PE", // Peru Sol
  PGK: "PG", // Papua New Guinea Kina
  PHP: "PH", // Philippines Peso
  PKR: "PK", // Pakistan Rupee
  PLN: "PL", // Poland Zloty
  PYG: "PY", // Paraguay Guarani
  QAR: "QA", // Qatar Riyal
  RON: "RO", // Romania Leu
  RSD: "RS", // Serbia Dinar
  RUB: "RU", // Russia Ruble
  RWF: "RW", // Rwanda Franc
  SAR: "SA", // Saudi Arabia Riyal
  SBD: "SB", // Solomon Islands Dollar
  SCR: "SC", // Seychelles Rupee
  SDG: "SD", // Sudan Pound
  SEK: "SE", // Sweden Krona
  SGD: "SG", // Singapore Dollar
  SHP: "SH", // Saint Helena Pound
  SLL: "SL", // Sierra Leone Leone (re-denominated in 2022)
  SOS: "SO", // Somalia Shilling
  SRD: "SR", // Suriname Dollar
  SSP: "SS", // South Sudan Pound
  STN: "ST", // São Tomé and Príncipe Dobra (NEW, replaces STD)
  SYP: "SY", // Syria Pound
  SZL: "SZ", // Eswatini Lilangeni
  THB: "TH", // Thailand Baht
  TJS: "TJ", // Tajikistan Somoni
  TMT: "TM", // Turkmenistan Manat
  TND: "TN", // Tunisia Dinar
  TOP: "TO", // Tonga Paʻanga
  TRY: "TR", // Turkey Lira
  TTD: "TT", // Trinidad and Tobago Dollar
  TWD: "TW", // Taiwan Dollar
  TZS: "TZ", // Tanzania Shilling
  UAH: "UA", // Ukraine Hryvnia
  UGX: "UG", // Uganda Shilling
  USD: "US", // US Dollar
  UYU: "UY", // Uruguay Peso
  UZS: "UZ", // Uzbekistan Som
  VES: "VE", // Venezuela Bolívar Soberano (NEW, replaces VEF)
  VND: "VN", // Vietnam Dong
  VUV: "VU", // Vanuatu Vatu
  WST: "WS", // Samoa Tala
  XAF: "CM", // Central African CFA Franc
  XCD: "AG", // East Caribbean Dollar
  XOF: "BJ", // West African CFA Franc
  XPF: "PF", // CFP Franc (French Pacific Territories)
  YER: "YE", // Yemen Rial
  ZAR: "ZA", // South Africa Rand
  ZMW: "ZM"  // Zambia Kwacha (NEW, replaces ZMK)
};

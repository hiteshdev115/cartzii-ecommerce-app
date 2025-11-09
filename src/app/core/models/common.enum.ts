// All Common Enums should be defined here

export enum Province {
  ON = 'on',
  NL = 'nl',
  PE = 'pe',
  NS = 'ns',
  NB = 'nb',
  QC = 'qc',
  MB = 'mb',
  SK = 'sk',
  AB = 'ab',
  BC = 'bc',
  YT = 'yt',
  NT = 'nt',
  NU = 'nu'
}

export enum ProvinceUppercase {
  ON = 'ON',
  NL = 'NL',
  PE = 'PE',
  NS = 'NS',
  NB = 'NB',
  QC = 'QC',
  MB = 'MB',
  SK = 'SK',
  AB = 'AB',
  BC = 'BC',
  YT = 'YT',
  NT = 'NT',
  NU = 'NU'
}

export enum Language {
  EN = 'en',
  FR = 'fr'
}

export enum LanguageUpperCase {
  EN = 'EN',
  FR = 'FR'
}

export enum LanguagePascalCase {
  EN = 'En',
  FR = 'Fr'
}

// Required for CanadaPost Options
export enum LanguageLocale {
  EN = 'en-ca',
  FR = 'fr-ca'
}

export enum ApplicationPage {
  BLANK = '',

  Home = 'home',
  Products = 'products',
  ProductDetails = 'productDetails',
  Cart = 'cart',
  Checkout = 'checkout',
  Confirmation = 'confirmation',

  HEADER_FOOTER = 'headerFooter'
}

export enum ApplicationId {
  cartzii = 'cartzii.com'
}

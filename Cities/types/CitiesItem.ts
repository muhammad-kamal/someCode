export interface Citiy {
  cityId: string,
  nameAr: string,
  nameEn: string,
  isActive: string
  countryId:string,
  countryName:string,
}

export interface CitiesItem {
  __type:string,
  CITIES:Array<Citiy>
}

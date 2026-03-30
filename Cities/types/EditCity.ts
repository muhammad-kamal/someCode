export interface EditCityDTO {
  cityId: string,
  nameAr: string,
  nameEn: string,
  isActive:string,
  countryId: string,
  countryName:string,
  sessionId: string,
}


export interface EditCityResponse {
  __type: string,
  BoolValue: boolean,
  StringValue: string
}
export interface ActiveDeactiveCityDTO {
  cityId: string,
  isActive:string,
  sessionId: string,
}


export interface ActiveDeactiveCityResponse {
  __type: string,
  BoolValue: boolean,
  StringValue: string
}
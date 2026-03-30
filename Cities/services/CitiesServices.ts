import { dashboardV1Url } from "@/services/RestServices";
import { post } from "@/services/RestServices";
import { ApiRequest } from "@/types/ApiRequest";
import { ApiResponse } from "@/types/ApiResponse";
import { CitiesFilterDTO } from "../types/CitiesFilterDTO";
import { AddCityDTO, AddCityResponse } from "../types/AddCityDTO";
import { CitiesItem } from "../types/CitiesItem";
import { getAllCountries } from "@/services/LookUp/Functions";
import { LookUpDTO } from "@/services/LookUp/type/LookUpDTO";
import { EditCityDTO, EditCityResponse } from "../types/EditCity";
import {  ActiveDeactiveCityDTO, ActiveDeactiveCityResponse} from "../types/activeDeactiveCity";
import { SwalTimerModel, swalTimer  } from "@/utilies/swal/swal";

//  ===================================  Functions ===================================

// --------------- citiesList ---------------
export async function citiesList(
  citiesFilterDTO: CitiesFilterDTO
): Promise<ApiResponse<CitiesItem>> {
  const apiRequest: ApiRequest<CitiesFilterDTO> = {
    url: dashboardV1Url + "GetCitiesList",
    body: citiesFilterDTO,
  };
  const response = await post<CitiesFilterDTO, CitiesItem>(apiRequest);

  return response;
}

// --------------- AddCity ---------------
export async function addCity(addCityDTO: AddCityDTO) {

  
  console.log(addCityDTO);

  const apiRequest: ApiRequest<AddCityDTO> = {
    url: dashboardV1Url + "AddCity",
    body: addCityDTO,
  };
  const response = await post<AddCityDTO, AddCityResponse>(apiRequest);

  if (response.ErrorCode == "1") {
    const swalTimerModel = {'icon': "success", 'title':"success!", 'text':response.ReturnedData.StringValue, 'timer':3600000} as SwalTimerModel;
    swalTimer(swalTimerModel)
  }

  
}

// --------------- EditCity ---------------
export async function editCity(editCityDTO: EditCityDTO): Promise<void> {
  const apiRequest: ApiRequest<EditCityDTO> = {
    url: dashboardV1Url + "UpdateCity",
    body: editCityDTO,
  };
  const response = await post<EditCityDTO, EditCityResponse>(apiRequest);

  if (response.ErrorCode == "1") {
    const swalTimerModel = {'icon': "success", 'title':"success!", 'text':response.ReturnedData.StringValue, 'timer':3600000} as SwalTimerModel;
    swalTimer(swalTimerModel)
  }

  // console.log(response);
  // return response;
}

// --------------- activeDeactiveCity ---------------
export async function activeDeactiveCity(
  activeDeactiveCityDTO: ActiveDeactiveCityDTO
): Promise<void> {
  console.log(activeDeactiveCityDTO);

  const apiRequest: ApiRequest<ActiveDeactiveCityDTO> = {
    url: dashboardV1Url + "ActivateDeactivateCity",
    body: activeDeactiveCityDTO,
  };
  const response = await post<
    ActiveDeactiveCityDTO,
    ActiveDeactiveCityResponse
  >(apiRequest);

  if (response.ErrorCode == "1") {
    const swalTimerModel = {'icon': "success", 'title':"success!", 'text':response.ReturnedData.StringValue, 'timer':3600000} as SwalTimerModel;
    swalTimer(swalTimerModel)
  }
}

// -------------

export async function getCountriesByKey(lookUpDTO: LookUpDTO) {
  var countryNamesArray = [];
  try {
    const response = await getAllCountries(lookUpDTO);
    

    if (response && response.data && Array.isArray(response.data)) {
      const data = response.data;
      if (data.length > 0) {
        // countryNamesArray = data.map((obj: any) => obj["name"]);
        countryNamesArray = data as any;
      } else {
        console.log("Response data array is empty.");
      }
    } else {
      console.log("Invalid or missing response data.");
    }
  } catch (error) {
    console.error("An error occurred while fetching countries:", error);
  } finally {
    return {
      countryNamesArray: countryNamesArray
    };
  }
}

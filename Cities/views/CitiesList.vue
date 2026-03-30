<script lang="ts">
import { CitiesFilterDTO } from "@/modules/Cities/types/CitiesFilterDTO";
import {
  citiesList,
  editCity,
  getCountriesByKey,
} from "../services/CitiesServices";
import AddCity from "./AddCity.vue";
import EditCity from "./EditCity.vue";
import ActivateCity from "./ActivateCity.vue";
import { CitiesItem, Citiy } from "../types/CitiesItem";
import { LookUpDTO } from "@/services/LookUp/type/LookUpDTO";
import { getSessionId } from "@/utilies/session/session";
import { getAllCountries } from "@/services/LookUp/Functions";

export default {
  name: "CitiesList",
  components: { AddCity, EditCity, ActivateCity },

  data() {
    return {
      citiesFilterDTO: {
        isActive: "",
        key: "",
        sessionId: getSessionId(),
        countryId: "",
        pageNumber: 1,
        pageSize: 10,
      } as CitiesFilterDTO,

      citiesItem: {} as CitiesItem,

      lookUpDTO: {
        key: "",
        sessionId: getSessionId(),
      } as LookUpDTO,

      countryNamesArray: [] as string[],

      loading: false,
      totalCount: 0,

      selectedCountryId: {
        id: 1,
        name: "سوريا | Syria",
      } as any,
    };
  },

  created() {
    (this as any).getResults(
      (this as any).citiesFilterDTO,
      (this as any).apiRequest
    );
  },
  methods: {
    getCountriesByKey,
    async getResults(citiesFilterDTO: CitiesFilterDTO): Promise<void> {
      citiesFilterDTO.countryId == null
        ? (citiesFilterDTO.countryId = "1")
        : (citiesFilterDTO.countryId =
            (this as any).selectedCountryId.id ?? "1");
      (this as any).loading = true;

      const response = await citiesList(citiesFilterDTO);

      (this as any).loading = false;
      (this as any).citiesItem = response.ReturnedData;
      (this as any).totalCount = response.TotalCount;
    },

    getCountries() {
      setTimeout(async () => {
        (this as any).countryNamesArray = (
          await getAllCountries((this as any).lookUpDTO)
        ).data;
      }, 500);
    },

    ResetFilter() {
      (this as any).citiesFilterDTO = {
        isActive: "",
        key: "",
        sessionId: getSessionId(),
        countryId: "",
        pageNumber: 1,
        pageSize: 10,
      } as CitiesFilterDTO;
      (this as any).citiesFilterDTO.countryId = "1";
      (this as any).selectedCountryId = {
        id: 1,
        name: "سوريا | Syria",
      };
      (this as any).getResults((this as any).citiesFilterDTO);
    },

    itemProps(item: any) {
      return {
        title: item.name,
      };
    },

    focusSearchCountry() {
      (this as any).$refs.searchField.focus();
    },
  },
};
</script>

<template>
  <div class="lead text-center bg-light p-3" style="font-weight: bold">
    Cities Info
  </div>
  <v-container>
    <div class="w-100 mb-6" justify="center">
      <v-card title="Filter By:" ref="form">
        <v-card-text>
          <v-row>
            <!--  Active -->
            <v-col cols="3">
              <div class="">
                <v-select
                  label="Status"
                  :items="['All', 'Active', 'inActive']"
                  :item-value="
                    (item) =>
                      item === 'All' ? '' : item === 'Active' ? '1' : '0'
                  "
                  variant="outlined"
                  v-model="citiesFilterDTO.isActive"
                  @keyup.enter="() => {citiesFilterDTO.pageNumber = 1; getResults(citiesFilterDTO)}"
                ></v-select>
              </div>
            </v-col>

            <!-- Key -->
            <v-col cols="3">
              <div>
                <v-text-field
                  label="Search on name"
                  variant="outlined"
                  v-model="citiesFilterDTO.key"
                  @keyup.enter="() => {citiesFilterDTO.pageNumber = 1;getResults(citiesFilterDTO)}"
                ></v-text-field>
              </div>
            </v-col>

            <!-- Country -->
            <v-col cols="4">
              <div>
                <v-select
                  v-model="selectedCountryId"
                  :hint="`Country`"
                  :items="countryNamesArray"
                  item-title="name"
                  item-value="id"
                  label="Country"
                  :item-props="true"
                  persistent-hint
                  return-object
                  single-line
                  @click="focusSearchCountry"
                  @keyup.enter="() => {citiesFilterDTO.pageNumber = 1; getResults(citiesFilterDTO)}"
                >
                  <template v-slot:prepend-item>
                    <v-text-field
                      v-model="lookUpDTO.key"
                      @input="getCountries"
                      label="Search"
                      single-line
                      hide-details
                      outlined
                      ref="searchField"
                    ></v-text-field>
                  </template>
                </v-select>
              </div>
            </v-col>
          </v-row>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-btn
            color=""
            variant="text"
            @click="getResults(citiesFilterDTO)"
            class="fw-bold mr-12"
            @keyup.enter=" () => {citiesFilterDTO.pageNumber = 1; getResults(citiesFilterDTO)}"
          >
            Search
          </v-btn>
          <v-btn variant="text" @click="ResetFilter"> Reset </v-btn>
        </v-card-actions>
      </v-card>
    </div>

    <div v-if="loading" class="text-center loading">
      <div class="p-1 fw-bold">Please Wait ..</div>
      <v-progress-circular
        :size="100"
        :width="8"
        color="#7e4279"
        indeterminate
      ></v-progress-circular>
    </div>

    <div class="d-flex align-items-center my-2">
        <AddCity @afterAction="getResults(citiesFilterDTO)" />
      </div>

    <v-table
      v-if="!loading"
      class="text-center border"
      fixed-header
      top
      density="compact"
      height="350"
    >
      <thead>
        <tr class="text-center border">
          <th class="text-center border fw-bold" style="background: #eee">
            ID
          </th>
          <th class="text-center border fw-bold" style="background: #eee">
            Name Arabic
          </th>
          <th class="text-center border fw-bold" style="background: #eee">
            Name English
          </th>
          <th class="text-center border fw-bold" style="background: #eee">
            Statuse
          </th>
          <th class="text-center border fw-bold" style="background: #eee">
            Actions
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in citiesItem.CITIES" :key="item.cityId">
          <td class="text-center border">{{ item["cityId"] }}</td>
          <td class="text-center border">{{ item["nameAr"] }}</td>
          <td class="text-center border">{{ item["nameEn"] }}</td>
          <td class="text-center border">{{ item["isActive"] }}</td>
          <td class="text-center border">
            <div class="d-flex justify-content-around my-1" style="width: 100%">
              <EditCity @afterAction="getResults(citiesFilterDTO)" :editCityDTO="item" />
              <ActivateCity @afterAction="getResults(citiesFilterDTO)" :activeDeactiveCityDTO="item" />
            </div>
          </td>
        </tr>
      </tbody>
    </v-table>

    <div class="text-xs-center d-flex justify-content-between">
      <div class="w-50">
        <v-pagination
          prev-icon="mdi-menu-left"
          next-icon="mdi-menu-right"
          v-model="citiesFilterDTO.pageNumber"
          :length="Math.ceil(totalCount / citiesFilterDTO.pageSize)"
          @click="getResults(citiesFilterDTO)"
        ></v-pagination>

        <p class="fw-bold">Total Count: {{ totalCount }}</p>
      </div>

      <!-- <div class="d-flex align-items-center">
        <AddCity @afterAction="getResults(citiesFilterDTO)" />
      </div> -->
    </div>
  </v-container>
</template>

<style>
</style>

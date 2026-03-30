<script lang="ts">
import { AddCityDTO } from "../types/AddCityDTO";
import { addCity } from "../services/CitiesServices";
import { LookUpDTO } from "@/services/LookUp/type/LookUpDTO";
import { getSessionId } from "@/utilies/session/session"
import { getCountriesByKey } from "../services/CitiesServices";
import router from '@/router';
import { getAllCountries } from "@/services/LookUp/Functions";


export default {
  name: "AddCity",

  data() {
    return {
      createModal: false,
      addCityDTO: {} as AddCityDTO,

      lookUpDTO: {
        sessionId: getSessionId(),
      } as LookUpDTO,

      countryNamesArray: [] as string[],
      nameIdCountriesMap: new Map<string, string>(),
      idNameCountriesMap: new Map<string, string>(),

      loading: false,
      fieldRequired: [(v: string) => !!v || "Field is required"],
      valid: true,
      selectedCountryId: 0 as any

    };
  },
  emits: ['afterAction'],

  methods: {
    resetDTO() {
      (this as any).addCityDTO = {
      };
      (this as any).selectedCountryId = 0;
    },

    async getResults(
      addCityDTO: AddCityDTO,
    ) {

      const { valid } = await (this as any).$refs.form.validate();
      if( !valid){
        return ;
      }
      (this as any).loading = true;
      addCityDTO.countryId = (this as any).selectedCountryId.id;
      addCityDTO.sessionId = getSessionId(),

      (this as any).loading = false;

      await addCity(addCityDTO);
      //window.location.reload();
      (this as any).$emit('afterAction');
      (this as any).createModal = false;
      (this as any).resetDTO();
    },

    // getCountriesByKey,
    getCountries() {
      setTimeout( async () => {
        (this as any).countryNamesArray = ((await getAllCountries((this as any).lookUpDTO)).data);
      }, 500);
    },

    itemProps (item: any) {
        return {
          title: item.name,

        }
      },

      focusSearchCountry(){
        (this as any).$refs.searchField.focus();
      }
  },

  created() { },
};
</script>

<template>
  <div class="text-center">
    <v-dialog v-model="createModal" persistent>
      <template v-slot:activator="{ props }">
        <v-btn icon color="deep-purple-accent-2" v-bind="props">
          <v-icon>mdi-plus</v-icon>
        </v-btn>
      </template>
      <v-card class="itemCard">
        <div v-if="loading" class="text-center">
          <v-progress-circular :size="40" :width="3" color="deep-purple-accent-1" indeterminate></v-progress-circular>
        </div>

        <v-card-title>
          <div class="headTitle">Add New City</div>
        </v-card-title>
        <v-card-text>
          <v-form ref="form" v-model="valid" lazy-validation>
            <v-text-field required label="English Name" prepend-icon="mdi-alphabetical-variant" :rules="fieldRequired"
              v-model="addCityDTO.nameEn"></v-text-field>
            <br />

            <v-text-field  v-model="addCityDTO.nameAr" label="Arabic Name" prepend-icon="mdi-abjad-arabic"
              :rules="fieldRequired"></v-text-field>
            <br />
            <div>
              <v-select
                label="Country"
                v-model="selectedCountryId"
                :items="countryNamesArray"
                :item-props="itemProps"
                prepend-icon="mdi-earth"
                @click="focusSearchCountry"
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
          </v-form>
        </v-card-text>
        <v-divider :thickness="2"></v-divider>
        <v-card-actions>
          <v-btn color="blue-grey darken-1" @click="
            getResults(addCityDTO);
          ">Save</v-btn>
          <v-btn color="blue-grey darken-1" @click="() => {resetDTO() ; createModal = false}">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style>
</style>
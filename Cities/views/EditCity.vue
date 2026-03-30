<script lang="ts">
import { EditCityDTO } from "../types/EditCity";
import { LookUpDTO } from "@/services/LookUp/type/LookUpDTO";
import { getSessionId } from "@/utilies/session/session";
import { getCountriesByKey, editCity } from "../services/CitiesServices";
import router from "@/router";
import { getAllCountries } from "@/services/LookUp/Functions";

export default {
  data() {
    return {
      editModal: false,
      editCityDTO: {} as EditCityDTO,

      lookUpDTO: {
        sessionId: getSessionId(),
        key: "",
      } as LookUpDTO,

      countryNamesArray: [
        {
          id: (this as any).editCityDTO.countryId,
          name: (this as any).editCityDTO.countryName
        }
      ] as any[],

      loading: false,
      fieldRequired: [(v: string) => !!v || "Field is required"],
      valid: true,
      selectedCountryId: {
        id: (this as any).editCityDTO.countryId,
        name: (this as any).editCityDTO.countryName
      } as any,
    };
  },
  emits: ['afterAction'],
  props: {
    editCityDTO: Object,
  },
  methods: {
    async getResults(editCityDTO: EditCityDTO) {
      const { valid } = await (this as any).$refs.form.validate();
      if( !valid){
        return ;
      }
      editCityDTO.countryId = (this as any).selectedCountryId.id;
      (editCityDTO.sessionId = getSessionId()), ((this as any).loading = true);
      
      await editCity(editCityDTO);
      (this as any).loading = false;
       //window.location.reload();
       (this as any).$emit('afterAction');
       (this as any).editModal = false;
    },

    getCountries() {
      setTimeout( async () => {
        (this as any).countryNamesArray = ((await getAllCountries((this as any).lookUpDTO)).data);
      }, 500);
    },

    itemProps (item: any) {
        return {
          name: item.name,

        }
      },

      focusSearchCountry(){
        (this as any).$refs.searchField.focus();
      }
  },
  created() {
    
  }
};
</script>

<template>
  <div class="text-center">
    <v-dialog v-model="editModal" persistent>
      <template v-slot:activator="{ props }">
        <v-btn
          class="mx-2"
          color="blue-grey"
          prepend-icon="mdi-pencil"
          v-bind="props"
        >
          Edit
        </v-btn>
      </template>

      <v-card class="itemCard">
        <div v-if="loading" class="text-center">
          <v-progress-circular
            :size="40"
            :width="3"
            color="blue-grey"
            indeterminate
          ></v-progress-circular>
        </div>
        <v-card-title>
          <div class="headTitle">
            Edit City:
            <u>{{ editCityDTO.nameEn + " - " + editCityDTO.nameAr }} </u>
            <div>{{ editCityDTO.countryName }}</div>
          </div>
        </v-card-title>
        <v-card-text>
          <v-form ref="form" v-model="valid" lazy-validation>
            <v-text-field
              label="English Name"
              prepend-icon="mdi-alphabetical-variant"
              :rules="fieldRequired"
              v-model="editCityDTO.nameEn"
            ></v-text-field>
            <br />

            <v-text-field
              v-model="editCityDTO.nameAr"
              label="Arabic Name"
              prepend-icon="mdi-abjad-arabic"
              :rules="fieldRequired"
            ></v-text-field>
            <br />

            <div>
              <v-select
              v-model="selectedCountryId"
              :hint="`Country`"
              :items="countryNamesArray"
              item-title="name"
              item-value="id"
              label="Country"
              :item-props="true"
              :rules="fieldRequired"
              persistent-hint
              return-object
              single-line  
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
            <br />
          </v-form>
        </v-card-text>
        <v-divider :thickness="2"></v-divider>
        <v-card-actions>
          <v-btn color="blue-grey darken-1" @click="getResults(editCityDTO)"
            >Save</v-btn
          >
          <v-btn color="blue-grey darken-1" @click="() => {editModal = false}"
            >Close</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style>
</style>

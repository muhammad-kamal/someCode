<script lang="ts">

import { ActiveDeactiveCityDTO } from "../types/activeDeactiveCity";
import { activeDeactiveCity } from "../services/CitiesServices"
import { getSessionId } from "@/utilies/session/session"
import router from '@/router';


export default {
  data() {
    return {
      deactivateModal: false,
      activeDeactiveCityDTO:{ sessionId :getSessionId(), isActive:''} as ActiveDeactiveCityDTO , 
      loading: false,
    };
  },
  emits: ['afterAction'],
  props: {
    activeDeactiveCityDTO : Object ,
  },
  methods: {
    async getResults(activeDeactiveCityDTO : ActiveDeactiveCityDTO){
      
      activeDeactiveCityDTO.isActive = activeDeactiveCityDTO.isActive == "1" ? "0" : "1"; 
      activeDeactiveCityDTO.sessionId = getSessionId();
      console.log(" activeDeactiveCityDTO :: ", );
      
       await activeDeactiveCity(activeDeactiveCityDTO);
       (this as any).deactivateModal = false;
       //window.location.reload();
       (this as any).$emit('afterAction');

    }
  },
};
</script>

<template>
  <div class="text-center">
    <v-dialog v-model="deactivateModal" persistent>
      <template v-slot:activator="{ props }" >
        <v-btn
          class="mx-2"
          :color="activeDeactiveCityDTO.isActive == '1' ? 'red' : 'green'"
          :prepend-icon="
            activeDeactiveCityDTO.isActive == '1' ? 'mdi-delete' : 'mdi-account-reactivate'
          "
          v-bind="props"
        >
          {{ activeDeactiveCityDTO.isActive == "1" ? "deActivate" : "Activate  " }}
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
        <v-card-text>
          <div class="headTitle">
            Are you sure to want
            {{activeDeactiveCityDTO.isActive == "1" ? "deActivate" : "Activate" }} city: <br>
             <u class="fs-6">{{ activeDeactiveCityDTO.nameEn + " - " + activeDeactiveCityDTO.nameAr }}</u>
          </div>
        </v-card-text>
        <v-card-actions>
          <v-btn
            color="#7e4279 "
            class="font-weight-bold"
            @click="getResults(activeDeactiveCityDTO)"
            >Yes</v-btn
          >
          <v-btn
            color="#7e4279 "
            class="font-weight-bold"
            @click="deactivateModal = false"
            >Close</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style>
</style>

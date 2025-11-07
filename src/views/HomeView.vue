<script setup lang="ts">
import { inject, onMounted } from 'vue';
import TheWelcome from '../components/TheWelcome.vue';
import { DataStore } from '@/storage/data-store';
const dataStore = inject<DataStore>('data-store');

onMounted(async () => {
  if (dataStore) {
    await dataStore.addPerson('man');
    console.log(await dataStore.getPersons());
  }
});
</script>

<template>
  <main>
    <TheWelcome />
  </main>
</template>

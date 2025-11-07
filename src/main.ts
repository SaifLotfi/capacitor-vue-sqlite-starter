import './assets/main.css';

import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router';
import { SqliteStore } from './storage/sqlite-store';
import { DataStore } from './storage/data-store';
import { Capacitor } from '@capacitor/core';
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';
import { defineCustomElements as jeepSqlite } from 'jeep-sqlite/loader';

const app = createApp(App);

app.use(createPinia());
app.use(router);

const sqliteStore = new SqliteStore();

window.addEventListener('DOMContentLoaded', async () => {
  try {
    if (Capacitor.getPlatform() === 'web') {
      // Web platform initialization
      await jeepSqlite(window);
      await customElements.whenDefined('jeep-sqlite');
      const jeepSqliteEl = document.createElement('jeep-sqlite');
      document.body.appendChild(jeepSqliteEl);
      await customElements.whenDefined('jeep-sqlite');
      const sqlite = new SQLiteConnection(CapacitorSQLite);
      await sqlite.initWebStore();
    }

    const dataStore = new DataStore(sqliteStore);

    dataStore
      .connect()
      .then(() => {
        app.provide('data-store', dataStore);
        console.log('Connected To DB');

        app.mount('#app');
      })
      .catch((error) => {
        alert(error);
      });
  } catch (err) {
    console.error('Error initializing app:', err);
    throw err;
  }
});

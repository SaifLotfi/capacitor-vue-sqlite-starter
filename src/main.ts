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

const sqliteStore = new SqliteStore();
const onWeb = Capacitor.getPlatform() === 'web';

window.addEventListener('DOMContentLoaded', async () => {
  try {
    if (onWeb) {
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

    await dataStore.connect();

    const app = createApp(App);

    app.use(createPinia());
    app.use(router);

    app.provide('data-store', dataStore);

    // to fix an issue I am facing: app is mounted before jeepSqlite is mounted
    setTimeout(
      () => {
        app.mount('#app');
      },
      onWeb ? 1000 : 0,
    );
  } catch (err) {
    console.error('Error initializing app:', err);
    throw err;
  }
});

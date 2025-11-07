# capacitor-sqlite-starter

- Starter template for projects using capacitor - vue - sqlite plugin
- Added a storage abstraction layer (in memory - sqlite). Storing data on the cloud could be done easily in the future
- Added a custom migration setup, as I was facing many issues with the db versioning offered by the library 

## Packages

```bash
# Install SQLite plugin
npm install @capacitor-community/sqlite

# Install jeep-sqlite for web platform support
npm install jeep-sqlite

npm install sql.js@1.11 # stick to this version

# Install PWA elements (required for web platform)
npm install @ionic/pwa-elements
```

## Credits

- [ionic-vue-sqlite-2024](https://github.com/aaronksaunders/ionic-vue-sqlite-2024/tree/main)
- [sqlite version issue](https://forum.ionicframework.com/t/problem-capacitor-community-sqlite-with-jeep/247244)

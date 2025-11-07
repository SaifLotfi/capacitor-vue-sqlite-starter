export const migrations = [
  {
    id: 1,
    statements: [
      {
        statement: ` CREATE TABLE IF NOT EXISTS person (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL
        ); `,
        values: [],
      },
    ],
  },
]

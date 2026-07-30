exports.up = (pgm) => {
  pgm.createTable("cities", {
    id: "id",
    name: { type: "text", notNull: true },
    lat: { type: "double precision", notNull: true },
    lon: { type: "double precision", notNull: true },
    country: { type: "text", notNull: true },
    created_at: {
      type: "timestamptz",
      notNull: true,
      default: pgm.func("now()"),
    },
  });
};

exports.down = (pgm) => {
  pgm.dropTable("cities");
};

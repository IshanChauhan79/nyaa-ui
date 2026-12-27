import { nanoid } from "@reduxjs/toolkit";

export const readFilterForm = (form) => {
  const data = new FormData(form);
  const read = (name) => data.get(name).trim();

  return {
    id: nanoid(),
    name: read("name"),
    text: read("text"),
    exclude: read("exclude"),
    resolutions: data.getAll("resolutions"),
    codecs: data.getAll("codecs"),
    category: read("category"),
    quality: read("quality"),
    minSeeders: Number(read("minSeeders")),
  };
};

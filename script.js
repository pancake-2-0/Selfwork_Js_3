export const get_data = async () => {
  const promise = await fetch("./products.json");
  const json = await promise.json();
  return json;
};

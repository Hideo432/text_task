export const getTarrifs = async () => {
  const response = await fetch("https://t-core.fit-hub.pro/Test/GetTariffs");
  const json = await response.json();
  return json;
};


const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=24";

export const fetchCourses = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Lỗi máy chủ: ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Dữ liệu API không đúng định dạng.");
  }

  const isValid = data.every(
    (item) =>
      item.id !== undefined &&
      typeof item.title === "string" &&
      typeof item.body === "string"
  );

  if (!isValid) {
    throw new Error("Dữ liệu học liệu không đầy đủ.");
  }

  return data;
};

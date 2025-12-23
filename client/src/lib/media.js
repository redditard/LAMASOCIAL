import { makeRequest } from "@/axios";
import { UPLOAD_BASE_URL } from "@/config";

const normalizeBase = (base) => base.replace(/\/+$/, "");
const uploadsBase = normalizeBase(UPLOAD_BASE_URL);

export const getMediaUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const cleanedPath = String(path).replace(/^\/+/, "");
  return `${uploadsBase}/${cleanedPath}`;
};

export const uploadFile = async (file) => {
  if (!file) return "";
  const formData = new FormData();
  formData.append("file", file);
  const response = await makeRequest.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

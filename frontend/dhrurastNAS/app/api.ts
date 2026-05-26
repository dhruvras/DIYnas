import { API_BASE_URL } from "./config";

export interface FileItem {
  name: string;
  url: string;
}

export const fetchFiles = async (category: "photo" | "video" | "docs"): Promise<FileItem[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/dhrurast/storage/${category}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${category}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching ${category}:`, error);
    return [];
  }
};

export const uploadFile = async (
  file: { uri: string; name: string; mimeType?: string },
  category: "uploadPhoto" | "uploadVideo" | "uploadDocs"
) => {
  try {
    const formData = new FormData();

    formData.append("file", {
      uri: file.uri,
      name: file.name,
      type: file.mimeType || "application/octet-stream",
    } as any);

    formData.append("userId", "123");
    formData.append("category", category);

    const response = await fetch(`${API_BASE_URL}/dhrurast/upload/${category}`, {
      method: "POST",
      body: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Upload Error:", error);
    throw error;
  }
};

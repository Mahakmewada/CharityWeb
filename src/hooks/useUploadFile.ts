import { useMutation } from "@tanstack/react-query";
import { uploadFile } from "../api/upload/upload.service";

const postUploadSingleFile = async ({
  file,
  folder,
}: {
  file: File;
  folder: string;
}) => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const response = await uploadFile(formData);
    return response;
  } catch (err) {
    throw new Error("Failed to upload file");
  }
};

export default function useUploadSingleFile() {
  return useMutation({
    mutationKey: ["upload_single_file"],
    mutationFn: postUploadSingleFile,
  });
}
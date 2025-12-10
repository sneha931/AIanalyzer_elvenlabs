// src/utils/blobHelper.js
import FetchBlob from "fetch-blob";

export const BlobCtor = typeof Blob !== "undefined" ? Blob : FetchBlob;

export function bufferToBlob(buffer, mimetype = "audio/webm") {
  return new BlobCtor([buffer], { type: mimetype });
}

export function bufferToBase64(buffer) {
  return buffer.toString("base64");
}

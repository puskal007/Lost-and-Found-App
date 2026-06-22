import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase/config";

export async function uploadImage(localUri) {
  const blob = await (await fetch(localUri)).blob();
  const imgRef = ref(storage, `items/${Date.now()}.jpg`);
  await uploadBytes(imgRef, blob);
  return await getDownloadURL(imgRef);
}

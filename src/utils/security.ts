export const encodeBase64 = (str: string | null) => {
   const bytes = new TextEncoder().encode(str ?? "");
   let binary = "";

   bytes.forEach(b => {
      binary += String.fromCharCode(b);
   });

   return btoa(binary);
}

export const decodeBase64 = (base64: any) => {
   const binary = atob(base64);

   const bytes = Uint8Array.from(
      binary,
      char => char.charCodeAt(0)
   );

   return new TextDecoder().decode(bytes);
}
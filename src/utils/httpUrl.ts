// Solo http(s): la web usa estas direcciones como enlace y como imagen
export const isHttpUrl = (url: string) => /^https?:\/\/\S+$/i.test(url);

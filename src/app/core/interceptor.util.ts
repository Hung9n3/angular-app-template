//check if the request url belong to the given domain
export function isDomain(domain: string, baseUrl: string, requestUrl: string) {
  return requestUrl.includes(`${baseUrl}/${domain}`);
}

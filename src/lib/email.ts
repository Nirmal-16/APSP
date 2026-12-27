// Addresses written as "name[at]iitm[dot]ac[dot]in" in the data files stay in
// that form in the page's HTML, so spam bots can't collect them. This turns
// one back into a real address, only when a visitor clicks to write.
export function realEmail(address: string) {
  return address.replaceAll("[at]", "@").replaceAll("[dot]", ".");
}

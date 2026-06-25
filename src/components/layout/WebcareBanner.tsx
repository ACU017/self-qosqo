import Script from "next/script";

export default function WebcareBanner() {
  return (
    <Script
      id="webcare-banner"
      src="https://webcachex-eu.datareporter.eu/loader/v5/cmp-load.js?url=c9495d29-6ba6-40f7-83c2-9e1f33ce724a.MxMt1KW8NWlV.5vd"
      strategy="lazyOnload"
    />
  );
}

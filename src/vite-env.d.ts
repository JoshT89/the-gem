/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BRAND_NAME?: string;
  readonly VITE_CONTACT_EMAIL?: string;
  readonly VITE_NEWSLETTER_ENDPOINT?: string;
  readonly VITE_PARTNER_INQUIRY_ENDPOINT?: string;

  readonly VITE_AMAZON_UK_TAG?: string;
  readonly VITE_AWIN_PUBLISHER_ID?: string;

  readonly VITE_VAULT_PUB_WALKS_URL?: string;
  readonly VITE_VAULT_WILD_SWIMS_URL?: string;
  readonly VITE_VAULT_FREE_BRITAIN_URL?: string;
  readonly VITE_VAULT_ALL_ACCESS_URL?: string;

  readonly VITE_OVERRIDE_OS_MAPS_URL?: string;
  readonly VITE_OVERRIDE_SYKES_URL?: string;
  readonly VITE_OVERRIDE_CANOPY_URL?: string;
  readonly VITE_OVERRIDE_COTSWOLD_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

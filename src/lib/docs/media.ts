// Where the guide's screenshots and PDF live. They are hosted on Google Drive (not in the
// repo): add a screenshot by uploading it, sharing it "anyone with the link" and putting
// its file id here. A name without an id falls back to /public/docs/<name>.png.
const DRIVE_IMAGE_IDS: Record<string, string> = {
  users: "1HdLwfPDx2mEMYlu4XZhtAeVyaBdX4CRy",
  "unverified-items": "1MwP6HUOIhEcvlL_mb_XKKBuji6l4P9Xu",
  settings: "1iyoqK6dtmLJuqEVUCMYNFm8humFw6mhp",
  "record-requirements": "1GGGDY8JomaEpkXfQNW_EQD_6by-m209j",
  quotes: "1BcydspgfRzTsOox1_twsjzUnCqV-Kmjp",
  "quote-import": "1nU713UhSHtm1CYXBOm92NGHyhV74uPuq",
  "purchase-orders": "1_X2hcSRxFoVpi4N_qWvLHMIXAsf-o9g0",
  login: "1UYnV1Ei95oQgjZ-M_4Y_GTDu_4C_-126",
  item: "1RiolSwJHU7zFfRU-TXIbM42zFkloYaqY",
  images: "1B9XGn9lyMnbab3_5tHhHT5Wnj6QWn7Si",
  help: "1hGUtwQQxjGSJRpKQBTDtU9gNTyWFb2df",
  dashboard: "1pOOXE7AXOCm8CyyXS8x8-DIRH4OGsf0U",
  conflicts: "1AtFJAGzQj9FTX5K1ueQR8RW3m7On9hOP",
  catalog: "1pjFazCCeGUQf0yo4qanANSkZTt1s73qB",
  "catalog-new": "1e1UEwgd3SdwmMNwXWZUg1-lcuYhgk1ZW",
  "catalog-export": "1PoFY58Q-VztplLnW-dvVlB4hVYCZs950",
};

export const GUIDE_PDF_URL = "https://drive.google.com/file/d/1Q1KTfP2i6tPbhtiY3lQoNTfgwMOKcsjY/view?usp=sharing";

export function docImageUrl(name: string): string {
  const id = DRIVE_IMAGE_IDS[name];
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1600` : `/docs/${name}.png`;
}

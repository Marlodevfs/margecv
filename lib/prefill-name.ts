/** Hands the name typed on the home page to the CV editor without leaving the browser. */
const KEY = 'margecv_prefill_name';

export function savePrefillName(name: string): void {
  try {
    const clean = name.trim().slice(0, 60);
    if (clean) sessionStorage.setItem(KEY, clean);
    else sessionStorage.removeItem(KEY);
  } catch {}
}

/** Reads the name once, then forgets it. */
export function takePrefillName(): string | null {
  try {
    const name = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return name;
  } catch {
    return null;
  }
}

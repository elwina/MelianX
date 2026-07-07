/**
 * Config utilities — pure Web implementation.
 * No platform detection; Tauri is only used for packaging.
 */

function timestamp(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
}

/** Save configuration as a downloadable JSON file (Web Blob API).
 *  Filename always includes a timestamp for uniqueness.
 */
export async function saveConfig(
  config: unknown,
  defaultPath?: string,
): Promise<string> {
  const base = (defaultPath?.trim().replace(/\.me\.json$/, '')) || 'melianx-config';
  const fileName = `${base}-${timestamp()}.me.json`;

  const blob = new Blob([JSON.stringify(config, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
  return fileName;
}

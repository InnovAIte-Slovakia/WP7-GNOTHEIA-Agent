// Modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/deepseek-v4.1-flash

/**
 * Builds the localStorage key for a grid's page size / column state. Query parameters and the
 * fragment are ignored on purpose: UI state carried there (e.g. the selected detail tab) must not
 * split the stored settings of the same screen - and the key would otherwise depend on whether the
 * URL was already updated when the grid was created.
 */
export default function getPagizeSizeKey(snapshotUrl, path?: string) {

  const urlPart = String(snapshotUrl || '')
    .split('?')[0]
    .split('#')[0]
    .replace(/\/[0-9]+$/, '/###') // replace segment with numbers (identificator segment) for ###
    .replace(/\/[0-9]+\//, '/###/') // replace segment with numbers (identificator segment) for ###
    .replace(/\/[A-Z]{2}-[0-9]+$/, '/###') // replace segment with 2 letters and numbers (id segment) for ###
    .replace(/^\//, '') // first slash
    .replace(/\//g, '_');
  return `${urlPart}___${path}`;

}

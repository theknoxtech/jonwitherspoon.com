// Text scans shared by build.mjs and the tests. Plain regexes, no dependencies.

const SECRET_RULES = [
    ['GUID', /[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/i],
    ['storage or connection secret', /AccountKey=|SharedAccessSignature|DefaultEndpointsProtocol|[?&]sig=|-----BEGIN|ssh-rsa AAAA/],
    ['insecure http link', /http:\/\//],
    ['pipe to shell', /curl[^|\n]*\|\s*(?:ba)?sh\b/],
    ['unsafe PowerShell', /ExecutionPolicy Bypass|Invoke-Expression|\biex\b/],
    ['NSG open to the world on 22 or 3389', /source-address-prefix(?:es)?\s+['"]?(?:\*|Internet|Any)\b[^\n]*\b(?:22|3389)\b|\b(?:22|3389)\b[^\n]*source-address-prefix(?:es)?\s+['"]?(?:\*|Internet|Any)\b/],
];

const HTML_RULES = [
    ['eval(', /\beval\(/], ['new Function', /new Function/], ['<iframe', /<iframe/i],
    ['youtube embed', /youtube\.com\/embed/], ['fetch(', /\bfetch\(/], ['XMLHttpRequest', /XMLHttpRequest/],
    ['new WebSocket(', /new\s+WebSocket\s*\(/], ['sendBeacon', /sendBeacon/], ['MD-102 storage key', /md102\.lab\.v1/],
    ['non-https href', /href=\\?["']http(?!s:\/\/)/i],
];

/** Returns a list of problems found in `text` (secrets, GUIDs, unsafe commands). Empty means clean. */
export function scanText(text) {
    const problems = [];
    for (const [name, pattern] of SECRET_RULES) {
        const hit = pattern.exec(text);
        if (hit) problems.push(`${name}: ${hit[0].slice(0, 60)}`);
    }
    return problems;
}

/** Returns a list of problems in a built HTML page. Empty means it passes. */
export function htmlSelfCheck(html) {
    const problems = HTML_RULES.filter(([, pattern]) => pattern.test(html)).map(([name]) => `forbidden: ${name}`);
    for (const [tag] of html.matchAll(/<a\b[^>]*target=\\?["']_blank[^>]*>/gi)) {
        const rel = /rel=\\?["']([^"']*)/i.exec(tag)?.[1] ?? '';
        if (!/\bnoopener\b/.test(rel) || !/\bnoreferrer\b/.test(rel)) problems.push(`target="_blank" without rel="noopener noreferrer": ${tag.slice(0, 80)}`);
    }
    return problems;
}

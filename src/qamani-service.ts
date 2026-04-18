/**
 * QAMANI Transpiler Logic for Frontend
 */

export const QAMANI_KEYWORDS: Record<string, string> = {
    // Imperial (English)
    'formula': 'if',
    'vibe': 'for',
    'state': 'while',
    'display': 'print',
    'legacy': 'def',
    'realm': 'class',
    'yield': 'return',
    'essence': 'import',
    'otherwise': 'else',
    'truth': 'True',
    'void': 'None',
    'falsity': 'False',

    // Sovereign (Arabic)
    'إذا': 'if',
    'كرر': 'for',
    'بينما': 'while',
    'اطبع': 'print',
    'مهمة': 'def',
    'فئة': 'class',
    'أرجع': 'return',
    'استورد': 'import',
    'وإلا': 'else',
    'حقيقة': 'True',
    'عدم': 'None',
    'زيف': 'False'
};

export function transpile(source: string): string {
    let pythonCode = source;

    // 1. Replace Comments (## -> #)
    pythonCode = pythonCode.replace(/##/g, '#');

    // 2. Sort keys by length descending
    const sortedKeywords = Object.keys(QAMANI_KEYWORDS).sort((a, b) => b.length - a.length);

    sortedKeywords.forEach(qKey => {
        const pKey = QAMANI_KEYWORDS[qKey];
        // Regex with lookbehind and lookahead for sovereign/imperial boundaries
        // We handle Arabic characters range \u0600-\u06FF
        const regex = new RegExp(`(?<![a-zA-Z0-9_\u0600-\u06FF])${qKey}(?![a-zA-Z0-9_\u0600-\u06FF])`, 'g');
        pythonCode = pythonCode.replace(regex, pKey);
    });

    return pythonCode;
}

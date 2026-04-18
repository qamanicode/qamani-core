#!/usr/bin/env node

/**
 * QAMANI Compiler: The Sovereign Transpiler
 * (c) 2026 QAMANI Tech System
 * Maps QAMANI Imperial and Arabic keywords to Python 3.
 */

const fs = require('fs');

const KEYWORDS = {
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

function compile(source) {
    let pythonCode = source;

    // 1. Replace Comments (## -> #)
    pythonCode = pythonCode.replace(/##/g, '#');

    // 2. Replace Keywords
    // We sort keys by length descending to avoid partial matches (e.g., "if" and "if_then")
    const sortedKeywords = Object.keys(KEYWORDS).sort((a, b) => b.length - a.length);

    sortedKeywords.forEach(qKey => {
        const pKey = KEYWORDS[qKey];
        // Match keyword only if it's not part of another word (word boundaries)
        // For Arabic, we use a broader regex since \b doesn't always handle it well
        const regex = new RegExp(`(?<![a-zA-Z0-9_\u0600-\u06FF])${qKey}(?![a-zA-Z0-9_\u0600-\u06FF])`, 'g');
        pythonCode = pythonCode.replace(regex, pKey);
    });

    return pythonCode;
}

// CLI Logic
if (require.main === module) {
    const args = process.argv.slice(2);
    if (args.length < 1) {
        console.log("Usage: qamani <file.qamani>");
        process.exit(1);
    }

    const filePath = args[0];
    if (!fs.existsSync(filePath)) {
        console.error(`File not found: ${filePath}`);
        process.exit(1);
    }

    const source = fs.readFileSync(filePath, 'utf8');
    const output = compile(source);
    
    // In actual production, this would save to a .py file and run it
    console.log("--- QAMANI Sovereign Transpilation Output ---");
    console.log(output);
}

module.exports = { compile, KEYWORDS };

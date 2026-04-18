const { compile, KEYWORDS } = require('./qamani-compiler');

/**
 * QAMANI Core API
 */
module.exports = {
    transpile: (source) => compile(source),
    getKeywords: () => ({ ...KEYWORDS }),
    version: "1.0.0"
};

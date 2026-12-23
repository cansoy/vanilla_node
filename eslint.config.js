module.exports = [
    // Shared rules
    {
        files: ["**/*.js"],

        rules: {
            "no-unused-vars": "warn",
            "no-undef": "error",
            "prefer-const": "warn"
        }
    },

    // Backend - Node.js
    {
        files: [
            "server.js",
            "utils/**/*.js",
            "tests/**/*.js",
            "ssr/**/*.js",
            "eslint.config.js"
        ],

        languageOptions: {
            sourceType: "commonjs",

            globals: {
                console: "readonly",
                __dirname: "readonly",
                __filename: "readonly",
                process: "readonly",
                Buffer: "readonly",
                fetch: "readonly"
            }
        }
    },

    // Frontend - Browser
    {
        files: ["public/**/*.js"],

        languageOptions: {
            sourceType: "script",

            globals: {
                console: "readonly",
                document: "readonly",
                window: "readonly",
                alert: "readonly",
                fetch: "readonly"
            }
        }
    }
]

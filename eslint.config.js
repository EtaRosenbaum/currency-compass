module.exports = [
    {
        files: ["**/*.js"],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: "commonjs",
            globals: {
                require: "readonly",
                module: "readonly",
                process: "readonly",
                __dirname: "readonly",
                console: "readonly",
                URLSearchParams: "readonly",
                fetch: "readonly",
                AbortSignal: "readonly"
            }
        },
        rules: {
            "no-unused-vars": "warn",
            "no-undef": "error",
            "semi": ["error", "always"]
        }
    },
    {
        files: ["public/**/*.js"],
        languageOptions: {
            globals: {
                document: "readonly"
            }
        }
    }
];
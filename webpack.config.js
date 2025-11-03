const path = require('path');

module.exports = {
    entry: {
        vscode: './src/vscode/extension.ts',
        chromeBackground: './src/chrome/background.ts',
        chromeContent: './src/chrome/content.ts',
    },
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].js',
    },
    resolve: {
        extensions: ['.ts', '.js'],
    },
    module: {
        rules: [
            {
                test: /\.ts$/,
                use: 'ts-loader',
                exclude: /node_modules/,
            },
        ],
    },
};
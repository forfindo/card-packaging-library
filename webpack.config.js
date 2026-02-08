const {VueLoaderPlugin} = require("vue-loader");

module.exports = {
    entry: {
        "example": "./src/card/my-example/my-example.js",
        "hello": "./src/card/hello-world/hello-world.js"
    },
    output: {
        filename: "[name].umd.js",
        library: {
            name: "[name]",
            type: 'umd',
            umdNamedDefine: true
        },
        publicPath: "/card/",
        globalObject: "this"
    },
    module: {
        rules: [
            {
                test: /\.vue$/,
                loader: "vue-loader"
            },
            {
                test: /\.css$/,
                use: ["vue-style-loader", "css-loader"]
            },
            {
                test: /\.js$/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: ['@babel/preset-env']
                    }
                }
            }
        ]
    },
    plugins: [
        new VueLoaderPlugin()
    ],
    mode: "development",
    externalsType: "window",
    externals: {"vue": ["$CRT", "Vue"]},
    devServer: {
        host: 'localhost',
        port: 7800,
        hot: true,
        headers: {
            "Access-Control-Allow-Origin": '*',
            "Access-Control-Allow-Headers": '*',
            "Access-Control-Allow-Methods": '*'
        }
    }
}
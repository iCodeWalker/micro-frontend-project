const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  module: {
    rules: [
      /**
       * loader: the goal of a loader is to tell the webpack to process some different files as we
       * start to import them inot our project
       */
      {
        test: /\.m?js$/ /** when we import a file with extension of mjs or js, we want it to be 
                processed by bable */,
        exclude:
          /node_modules/ /** exclude bable from running node modlues js files */,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-react", "@babel/preset-env"],
            plugins: ["@babel/plugin-transform-runtime"],
          },
        },
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
};

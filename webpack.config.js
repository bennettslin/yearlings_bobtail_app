const webpack = require('webpack');
const path = require('path');

const PATHS = {
    app: path.join(__dirname, 'app'),
    build: path.join(__dirname, 'build')
};

module.exports = {

    /**
     * Entry accepts a path or an object of entries. We'll be using the latter
     * form given it's convenient with more complex configurations.
     */
    entry: {
        app: PATHS.app
    },

    // '' is needed to allow imports without an extension.
    resolve: {
        extensions: ['', '.js', '.jsx']
    },

    output: {
        path: PATHS.build,
        filename: 'bundle.js'
    },

    plugins: process.env.NODE_ENV === 'production' ? [
        new webpack.optimize.DedupePlugin(),
        new webpack.optimize.OccurrenceOrderPlugin(),
        new webpack.optimize.UglifyJsPlugin()
    ] : [],

    module: {
        loaders: [
            {
                test: /\.(eot|woff|woff2|ttf|svg|png|jpg)$/,
                loader: 'url-loader?limit=30000&name=[name]-[hash].[ext]'
            },
            {
                // http://survivejs.com/webpack/loading-less-or-sass/
                test: /\.less$/,
                loader: 'style!css!less',

                // Include accepts either a path or an array of paths.
                include: PATHS.app
            },
            {
                // Set up jsx. This accepts js too, thanks to RegExp.
                test: /\.jsx?$/,
                exclude: /node_modules/,
                loader: 'babel-loader?presets[]=es2015&presets[]=react',
                /**
                 * Parse only app files! Without this it will go through the
                 * entire project. In addition to being slow, that will most
                 * likely result in an error.
                 */
                include: PATHS.app
            },
        ]
    }
}

module.exports = (args, env, dir = process.cwd()) => {
    const {devServer} = require('@yandex/ymaps3-cli/webpack.config')(args, env, dir);
    return {mode: 'development', entry: {}, devServer};
};

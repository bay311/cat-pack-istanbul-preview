// The existing, single-thread Godot 4.8 Web template is compressed for mobile delivery.
(() => {
    const nativeFetch = window.fetch.bind(window);
    window.fetch = async (input, options) => {
        const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url, location.href);
        if (url.origin === location.origin && url.pathname.endsWith('/index.wasm')) {
            url.pathname += '.bin';
            const compressed = await nativeFetch(url.href, options);
            if (!compressed.ok) throw new Error('Unable to download Godot engine: ' + compressed.status);
            if (!('DecompressionStream' in window)) throw new Error('Please update Safari to a current iOS version.');
            const decoded = compressed.body.pipeThrough(new DecompressionStream('gzip'));
            return new Response(decoded, {
                status: 200,
                headers: {'Content-Type':'application/wasm', 'Content-Length':'32012415'}
            });
        }
        return nativeFetch(input, options);
    };
})();

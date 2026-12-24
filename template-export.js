/* Create share links and self-contained, editable offline pages. */
(function () {
    "use strict";

    const LINK_LIMIT = 24000;
    const ASSET_PATHS = [
        ...[2, 3, 4, 5, 6, 7, 8, 10, 11, 13, 16, 17, 18, 19, 20, 22, 25, 26]
            .map(note => `./video/${note}.mp3`),
        "./video/55.mp3",
        "./video/snjxh.mp3",
        "./img/title.ico"
    ];

    function jsonForScript(value) {
        return JSON.stringify(value).replace(/</g, "\\u003c")
            .replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
    }

    function base64URL(value) {
        const bytes = new TextEncoder().encode(JSON.stringify(value));
        let binary = "";
        for (let start = 0; start < bytes.length; start += 32768) {
            binary += String.fromCharCode(...bytes.subarray(start, start + 32768));
        }
        return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    }

    function isLocalAddress(url) {
        const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
        if (!/^https?:$/.test(url.protocol)) return true;
        if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local")) return true;
        if (host === "::1" || host === "::" || /^f[cd][\da-f]{2}:/i.test(host) || /^fe[89ab][\da-f]:/i.test(host)) return true;
        const parts = host.split(".");
        if (parts.length !== 4 || !parts.every(part => /^\d{1,3}$/.test(part))) return false;
        const [first, second] = parts.map(Number);
        return first === 0 || first === 10 || first === 127 ||
            (first === 169 && second === 254) || (first === 192 && second === 168) ||
            (first === 172 && second >= 16 && second <= 31);
    }

    async function copyText(value) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            try {
                await navigator.clipboard.writeText(value);
                return;
            } catch (_) {
                // The older selection-based fallback also works in some HTTP browsers.
            }
        }
        const field = document.createElement("textarea");
        field.value = value;
        field.setAttribute("aria-label", "专属链接");
        field.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;";
        const previousFocus = document.activeElement;
        (document.querySelector("dialog[open]") || document.body).appendChild(field);
        field.focus();
        field.select();
        field.setSelectionRange(0, value.length);
        let copied = false;
        try {
            copied = document.execCommand("copy");
        } catch (_) {
            copied = false;
        } finally {
            field.remove();
            if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
        }
        if (!copied) throw new Error("浏览器未允许复制链接，请尝试下载专属页面。");
    }

    async function copyLink(config) {
        if (config.song?.source === 'upload') {
            throw new Error('你使用了自己上传的歌曲，请下载专属页面发送，歌曲和暗号会一起保留。');
        }
        const url = new URL(window.location.href);
        if (isLocalAddress(url)) {
            throw new Error("当前页面没有公开网址，无法复制专属链接。请在已部署的网站中操作。");
        }
        url.hash = "confession=" + base64URL(config);
        if (url.href.length > LINK_LIMIT) {
            throw new Error("定制内容较多，专属链接过长。请下载专属页面发送，文字会完整保留。");
        }
        await copyText(url.href);
        return url.href;
    }

    async function readText(path) {
        // Exported pages keep their script/style sources inline for further editing.
        const bundled = Array.from(document.querySelectorAll("[data-piano-source]"))
            .find(element => element.getAttribute("data-piano-source") === path);
        if (bundled) return bundled.textContent;
        const response = await fetch(new URL(path, document.baseURI));
        if (!response.ok) throw new Error(`资源读取失败：${path}`);
        return response.text();
    }

    async function readAsset(path) {
        if (window.PIANO_ASSETS && typeof window.PIANO_ASSETS[path] === "string") {
            return window.PIANO_ASSETS[path];
        }
        const response = await fetch(new URL(path, document.baseURI));
        if (!response.ok) throw new Error(`资源读取失败：${path}`);
        let blob = await response.blob();
        // Static hosts may serve an unfamiliar extension as application/octet-stream.
        const mime = path.endsWith(".mp3") ? "audio/mpeg" :
            path.endsWith(".jpg") ? "image/jpeg" : "image/x-icon";
        blob = new Blob([blob], { type: mime });
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(new Error(`资源读取失败：${path}`));
            reader.readAsDataURL(blob);
        });
    }

    async function sourceHTML() {
        if (typeof window.PIANO_SOURCE_HTML === "string") return window.PIANO_SOURCE_HTML;
        if (window.location.protocol === "file:") {
            throw new Error("请从已部署的网站打开页面后再下载专属页面；下载后的文件可以直接离线打开。");
        }
        const sourceURL = new URL(window.location.href);
        sourceURL.hash = "";
        const response = await fetch(sourceURL);
        if (!response.ok) throw new Error("无法读取页面，请刷新后重新下载。");
        return response.text();
    }

    async function buildHTML(config) {
        const originalHTML = await sourceHTML();
        const page = new DOMParser().parseFromString(originalHTML, "text/html");
        const assets = Object.fromEntries(await Promise.all(ASSET_PATHS.map(async path => [path, await readAsset(path)])));

        for (const link of Array.from(page.querySelectorAll('link[rel="stylesheet"]'))) {
            const path = link.getAttribute("href");
            const style = page.createElement("style");
            style.setAttribute("data-piano-source", path);
            style.textContent = await readText(path);
            link.replaceWith(style);
        }

        for (const script of Array.from(page.querySelectorAll("script[src]"))) {
            const path = script.getAttribute("src");
            const inline = page.createElement("script");
            inline.setAttribute("data-piano-source", path);
            // Prevent an embedded literal closing tag from ending the HTML script element.
            inline.textContent = (await readText(path)).replace(/<\/script/gi, "<\\/script");
            script.replaceWith(inline);
        }

        for (const icon of page.querySelectorAll('link[rel~="icon"]')) {
            icon.setAttribute("href", assets["./img/title.ico"]);
        }
        page.querySelectorAll("#piano-template-data, #piano-template-assets").forEach(element => element.remove());

        const data = page.createElement("script");
        data.id = "piano-template-data";
        data.type = "application/json";
        data.textContent = jsonForScript(config);
        const resources = page.createElement("script");
        resources.id = "piano-template-assets";
        resources.textContent = "window.PIANO_ASSETS=" + jsonForScript(assets) + ";\n" +
            "window.PIANO_SOURCE_HTML=" + jsonForScript(originalHTML) + ";";
        // Keep the encoding declaration within the first 1024 bytes, even when the
        // following resource map contains several megabytes of inline audio.
        const charset = page.head.querySelector("meta[charset]") || page.createElement("meta");
        charset.setAttribute("charset", "UTF-8");
        // Resource/config declarations must be available before any application scripts.
        page.head.prepend(charset, data, resources);
        page.title = config.title || "写给你的钢琴情书";
        return "<!DOCTYPE html>\n" + page.documentElement.outerHTML;
    }

    async function download(config) {
        let html;
        try {
            html = await buildHTML(config);
        } catch (error) {
            if (window.location.protocol === "file:" && !window.PIANO_SOURCE_HTML) throw error;
            throw new Error("下载未完成：" + (error.message || "无法读取页面资源，请刷新后重试。"));
        }
        const name = String(config.recipient || config.title || "给你")
            .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "").trim().slice(0, 70) || "给你";
        const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = name + "的钢琴情书.html";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
        return true;
    }

    window.PianoTemplateExport = Object.freeze({ download, copyLink });
})();

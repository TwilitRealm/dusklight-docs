import { defineHastPlugin } from "satteri";

/**
 * Creates a plugin for automatically prefixing links with the astro base path.
 * @param base The base path (e.g. `/dusklight-docs`) of the docs site. Must not be empty or contain trailing slashes.
 * @returns A sätteri HAST plugin.
 */
export function linkBasePlugin(base: string) {
    if (base.endsWith("/") || base === "") {
        throw Error("Invalid base path");
    }

    return defineHastPlugin({
        name: "link-base",
        element: {
            filter: ["a"],
            visit(node, ctx) {
                const href = node.properties.href;
                if (typeof href === "string" && href.startsWith("/")) {
                    ctx.setProperty(node, "href", base + href);
                }
            },
        }
    })
};

function trimRight(val: string, char: string): string {
    if (char.length !== 1) {
        throw Error("Invalid char length");
    }

    const cp = char.at(0);
    while (val.length > 0 && val.at(val.length - 1) === cp) {
        val = val.substring(0, val.length - 1);
    }

    return val;
}

export function pageHref(path: string): string {
    return trimRight(import.meta.env.BASE_URL, "/") + path;
}

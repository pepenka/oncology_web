import {maxLink} from "./config.ts";
import {vkLink} from "./config.ts";
import {rutubeLink} from "./config.ts";

export const openInNewTab = (link: string) => {
    window.open(link, "_blank");
};

export const maxRedirect = () => {
    openInNewTab(maxLink);
}

export const vkRedirect = () => {
    openInNewTab(vkLink);
}

export const rutubeRedirect = () => {
    openInNewTab(rutubeLink);
}

export const isValidName = (value: string) => {
    return /^[A-Za-zА-Яа-яЁё -]*$/.test(value);
}

export const isNumber = (symbol: string) => {
    return /^[0-9]$/.test(symbol);
}
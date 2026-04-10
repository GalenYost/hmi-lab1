export type IgnoreItem = HTMLElement | string;

interface ClickOutsideParams {
    handler: () => void;
    ignore?: IgnoreItem[];
}

export function clickOutside(
    node: HTMLElement, 
    params: ClickOutsideParams | (() => void)
) {
    let { handler, ignore = [] } = typeof params === "function" 
        ? { handler: params } 
        : params;

    const handleClick = (event: MouseEvent) => {
        const target = event.target as Node;

        if (!node || node.contains(target) || event.defaultPrevented) {
            return;
        }

        for (const item of ignore) {
            const el = typeof item === "string" ? document.querySelector(item) : item;
            if (el && el.contains(target)) {
                return;
            }
        }

        handler();
    };

    document.addEventListener("click", handleClick, true);

    return {
        update(newParams: ClickOutsideParams | (() => void)) {
            if (typeof newParams === "function") {
                handler = newParams;
            } else {
                handler = newParams.handler;
                ignore = newParams.ignore || [];
            }
        },
        destroy() {
            document.removeEventListener("click", handleClick, true);
        }
    };
}

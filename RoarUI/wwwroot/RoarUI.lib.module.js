export function afterWebStarted(blazor) {
    roarGeneralFunction();
    bubbleNonBubblingEvents();
    separateAmbianceEvents();
    registerRoarEvents(blazor);
    keepBlazorToastItemsAttached();
    keepCarouselActiveSlideOnChildChange();
}

export function afterStarted(blazor) {
    roarGeneralFunction();
    bubbleNonBubblingEvents();
    separateAmbianceEvents();
    registerRoarEvents(blazor);
    keepBlazorToastItemsAttached();
    keepCarouselActiveSlideOnChildChange();
}

let nonBubblingEventsPatched = false;

function bubbleNonBubblingEvents() {
    if (nonBubblingEventsPatched) {
        return;
    }

    nonBubblingEventsPatched = true;

    document.addEventListener("wa-intersect", event => {
        event.target.dispatchEvent(new CustomEvent("roar-intersect", { bubbles: true, detail: event.detail }));
    }, true);
}

let ambianceEventsPatched = false;

function separateAmbianceEvents() {
    if (ambianceEventsPatched) {
        return;
    }

    ambianceEventsPatched = true;

    for (const name of ["load", "error"]) {
        document.addEventListener(`wa-${name}`, event => {
            if (event.target.localName === "wa-ambiance") {
                event.target.dispatchEvent(new CustomEvent(`roar-ambiance-${name}`, { bubbles: true }));
            }
        }, true);
    }
}

let toastItemsPatched = false;

function keepBlazorToastItemsAttached() {
    if (toastItemsPatched) {
        return;
    }

    toastItemsPatched = true;

    customElements.whenDefined("wa-toast-item").then(toastItem => {
        const remove = toastItem.prototype.remove;
        toastItem.prototype.remove = function () {
            if (!this.hasAttribute("data-roar-toast-item")) {
                remove.call(this);
                return;
            }

            this.roarDismissed = true;
            this.style.display = "none";
        };
    });

    customElements.whenDefined("wa-toast").then(toast => {
        const getToastItems = toast.prototype.getToastItems;
        toast.prototype.getToastItems = function () {
            return getToastItems.call(this).filter(item => !item.roarDismissed);
        };
    });
}

let carouselActiveSlidePatched = false;

function keepCarouselActiveSlideOnChildChange() {
    if (carouselActiveSlidePatched) {
        return;
    }

    carouselActiveSlidePatched = true;

    customElements.whenDefined("wa-carousel").then(carousel => {
        const rememberActiveSlide = element => {
            element.roarSlides = element.getSlides();
            element.roarActiveSlide = element.roarSlides[element.activeSlide] ?? null;
        };

        const findActiveSlideIndex = element => {
            const previousSlides = element.roarSlides;
            const previousActiveSlide = element.roarActiveSlide;

            if (!previousSlides || !previousActiveSlide) {
                return -1;
            }

            const slides = element.getSlides();
            const index = slides.indexOf(previousActiveSlide);

            if (index >= 0) {
                return index;
            }

            const previousIndex = previousSlides.indexOf(previousActiveSlide);
            const nextSurvivor = previousSlides.slice(previousIndex + 1).find(slide => slides.includes(slide));
            const previousSurvivor = previousSlides.slice(0, previousIndex).reverse().find(slide => slides.includes(slide));
            const survivor = nextSurvivor ?? previousSurvivor;

            return survivor ? slides.indexOf(survivor) : 0;
        };

        const initializeSlides = carousel.prototype.initializeSlides;
        carousel.prototype.initializeSlides = function (...args) {
            const index = findActiveSlideIndex(this);

            if (index >= 0) {
                this.activeSlide = index;
            }

            initializeSlides.apply(this, args);
            rememberActiveSlide(this);
        };

        const handleSlideChange = carousel.prototype.handleSlideChange;
        carousel.prototype.handleSlideChange = function (...args) {
            handleSlideChange.apply(this, args);
            rememberActiveSlide(this);
        };
    });
}

function registerRoarEvents(blazor) {
    const events = {
        roarafterhide: {
            browserEventName: "wa-after-hide",
            createEventArgs: () => ({})
        },
        roaraftershow: {
            browserEventName: "wa-after-show",
            createEventArgs: () => ({})
        },
        roarhide: {
            browserEventName: "wa-hide",
            createEventArgs: event => {
                switch (event.target?.localName) {
                    case "wa-dialog":
                        return { dialog: { selfClose: event.detail?.source === event.target.dialog } };
                    case "wa-drawer":
                        return { drawer: { selfClose: event.detail?.source === event.target.drawer } };
                    case "wa-lightbox":
                        return {
                            lightbox: {
                                selfClose: event.detail?.source === event.target.dialog,
                                sourceTagName: event.detail?.source?.localName,
                                sourceId: event.detail?.source?.id || null,
                                sourcePart: event.detail?.source?.getAttribute("part") ?? null
                            }
                        };
                    default:
                        return {};
                }
            }
        },
        roarshow: {
            browserEventName: "wa-show",
            createEventArgs: () => ({})
        },
        roarselect: {
            browserEventName: "wa-select",
            createEventArgs: event => {
                switch (event.target?.localName) {
                    case "wa-dropdown":
                        return {
                            dropdown: {
                                selectedItem: event.detail?.item?.value ?? null,
                                checked: event.detail?.item?.type === "checkbox" ? event.detail.item.checked : null
                            }
                        };
                    default:
                        return {};
                }
            }
        },
        roarblur: {
            browserEventName: "blur",
            createEventArgs: event => ({ type: event.type })
        },
        roarfocus: {
            browserEventName: "focus",
            createEventArgs: event => ({ type: event.type })
        },
        roarchange: {
            browserEventName: "change",
            createEventArgs: createRoarValueEventArgs
        },
        roarhover: {
            browserEventName: "wa-hover",
            createEventArgs: event => ({ rating: { phase: event.detail.phase, value: event.detail.value } })
        },
        roarinput: {
            browserEventName: "input",
            createEventArgs: createRoarValueEventArgs
        },
        roarreposition: {
            browserEventName: "wa-reposition",
            createEventArgs: event => {
                switch (event.target?.localName) {
                    case "wa-split-panel":
                        const { position, positionInPixels, size } = event.target;

                        if (!(size > 0) || !Number.isFinite(position) || !Number.isFinite(positionInPixels)) {
                            return {};
                        }

                        return { splitPanel: { position, positionInPixels } };
                    default:
                        return {};
                }
            }
        },
        roarresize: {
            browserEventName: "wa-resize",
            createEventArgs: event => ({
                entries: event.detail.entries.map(entry => ({
                    targetId: entry.target.id,
                    contentRect: {
                        x: entry.contentRect.x,
                        y: entry.contentRect.y,
                        width: entry.contentRect.width,
                        height: entry.contentRect.height,
                        top: entry.contentRect.top,
                        right: entry.contentRect.right,
                        bottom: entry.contentRect.bottom,
                        left: entry.contentRect.left
                    },
                    borderBoxSize: Array.from(entry.borderBoxSize ?? [], size => ({ inlineSize: size.inlineSize, blockSize: size.blockSize })),
                    contentBoxSize: Array.from(entry.contentBoxSize ?? [], size => ({ inlineSize: size.inlineSize, blockSize: size.blockSize })),
                    devicePixelContentBoxSize: Array.from(entry.devicePixelContentBoxSize ?? [], size => ({ inlineSize: size.inlineSize, blockSize: size.blockSize }))
                }))
            })
        },
        roarintersect: {
            browserEventName: "roar-intersect",
            createEventArgs: event => {
                const entry = event.detail.entry;

                return {
                    entry: {
                        targetId: entry.target.id,
                        isIntersecting: entry.isIntersecting,
                        intersectionRatio: entry.intersectionRatio,
                        time: entry.time,
                        boundingClientRect: createRoarRect(entry.boundingClientRect),
                        intersectionRect: createRoarRect(entry.intersectionRect),
                        rootBounds: entry.rootBounds ? createRoarRect(entry.rootBounds) : null
                    }
                };
            }
        },
        roartabshow: {
            browserEventName: "wa-tab-show",
            createEventArgs: event => {
                switch (event.target?.localName) {
                    case "wa-tab-group":
                        return { tabGroup: { tabName: event.detail.name } };
                    default:
                        return {};
                }
            }
        },
        roartabhide: {
            browserEventName: "wa-tab-hide",
            createEventArgs: event => {
                switch (event.target?.localName) {
                    case "wa-tab-group":
                        return { tabGroup: { tabName: event.detail.name, activatingTabName: event.target.active } };
                    default:
                        return {};
                }
            }
        },
        roarslidechange: {
            browserEventName: "wa-slide-change",
            createEventArgs: event => {
                switch (event.target?.localName) {
                    case "wa-carousel":
                        return { carousel: { index: event.detail.index, slide: event.detail.slide ? { id: event.detail.slide.id } : null } };
                    default:
                        return {};
                }
            }
        },
        roaritemchange: {
            browserEventName: "wa-item-change",
            createEventArgs: event => {
                switch (event.target?.localName) {
                    case "wa-lightbox":
                        return {
                            lightbox: {
                                index: event.detail.index,
                                previousIndex: event.detail.previousIndex,
                                item: getLightboxItemInfo(event.detail.item),
                                previousItem: getLightboxItemInfo(event.detail.previousItem)
                            }
                        };
                    default:
                        return {};
                }
            }
        },
        roarselectionchange: {
            browserEventName: "wa-selection-change",
            createEventArgs: event => {
                switch (event.target?.localName) {
                    case "wa-tree":
                        return { tree: { selectedValue: event.detail.selection[0]?.getAttribute("value") ?? null, selectedValues: event.detail.selection.map(item => item.getAttribute("value")) } };
                    default:
                        return {};
                }
            }
        },
        roarclear: {
            browserEventName: "wa-clear",
            createEventArgs: () => ({})
        },
        roarcreate: {
            browserEventName: "wa-create",
            createEventArgs: event => ({ tagInput: { inputValue: event.detail.inputValue } })
        },
        roartaginputblur: {
            browserEventName: "blur",
            createEventArgs: event => ({ type: event.type })
        },
        roarbeforeinput: {
            browserEventName: "beforeinput",
            createEventArgs: () => ({})
        },
        roaraftercollapse: {
            browserEventName: "wa-after-collapse",
            createEventArgs: createRoarAccordionEventArgs
        },
        roarafterexpand: {
            browserEventName: "wa-after-expand",
            createEventArgs: createRoarAccordionEventArgs
        },
        roarcollapse: {
            browserEventName: "wa-collapse",
            createEventArgs: createRoarAccordionEventArgs
        },
        roarexpand: {
            browserEventName: "wa-expand",
            createEventArgs: createRoarAccordionEventArgs
        },
        roarlazychange: {
            browserEventName: "wa-lazy-change",
            createEventArgs: () => ({})
        },
        roarlazyload: {
            browserEventName: "wa-lazy-load",
            createEventArgs: () => ({})
        },
        roarremove: {
            browserEventName: "wa-remove",
            createEventArgs: () => ({})
        },
        roarcomplete: {
            browserEventName: "wa-complete",
            createEventArgs: () => ({})
        },
        roarcopy: {
            browserEventName: "wa-copy",
            createEventArgs: event => {
                switch (event.target?.localName) {
                    case "wa-copy-button":
                        return { copyButton: { value: event.detail.value } };
                    default:
                        return {};
                }
            }
        },
        roarbeforepagechange: {
            browserEventName: "wa-before-page-change",
            createEventArgs: event => ({ pagination: { page: event.detail.page, pageSize: event.detail.pageSize } })
        },
        roarpagechange: {
            browserEventName: "wa-page-change",
            createEventArgs: event => ({ pagination: { page: event.detail.page, pageSize: event.detail.pageSize } })
        },
        roarbeforestepchange: {
            browserEventName: "wa-before-step-change",
            createEventArgs: createRoarStepperEventArgs
        },
        roarstepchange: {
            browserEventName: "wa-step-change",
            createEventArgs: createRoarStepperEventArgs
        },
        roarerror: {
            browserEventName: "wa-error",
            createEventArgs: () => ({})
        },
        roarload: {
            browserEventName: "wa-load",
            createEventArgs: () => ({})
        },
        roarambianceload: {
            browserEventName: "roar-ambiance-load",
            createEventArgs: event => {
                const { palette, accent, lightest, darkest } = event.target;

                return { ambiance: { palette, accent, lightest, darkest } };
            }
        },
        roarambianceerror: {
            browserEventName: "roar-ambiance-error",
            createEventArgs: () => ({})
        },
        roarfinish: {
            browserEventName: "wa-finish",
            createEventArgs: () => ({})
        },
        roarcancel: {
            browserEventName: "wa-cancel",
            createEventArgs: () => ({})
        }
    };

    for (const [eventName, options] of Object.entries(events)) {
        blazor.registerCustomEventType(eventName, options);
    }
}

function createRoarRect(rect) {
    return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        left: rect.left
    };
}

function createRoarAccordionEventArgs(event) {
    switch (event.target?.localName) {
        case "wa-accordion": {
            const item = event.detail?.item;

            if (!item) {
                return {};
            }

            return { accordion: { item: { id: item.id, label: item.label, expanded: item.expanded, disabled: item.disabled } } };
        }
        default:
            return {};
    }
}

function createRoarStepperEventArgs(event) {
    const snapshotStep = step => step == null ? null : {
        id: step.id,
        name: step.name,
        completed: step.completed,
        loading: step.loading,
        disabled: step.disabled
    };

    return {
        stepper: {
            name: event.detail.name,
            previousName: event.detail.previousName,
            step: snapshotStep(event.detail.step),
            previousStep: snapshotStep(event.detail.previousStep)
        }
    };
}

function createRoarValueEventArgs(event) {
    switch (event.target?.localName) {
        case "wa-checkbox":
            return { checkbox: { checked: event.target.checked, indeterminate: event.target.indeterminate } };
        case "wa-switch":
            return { switch: { checked: event.target.checked } };
        case "wa-rating":
            return { rating: { value: event.target.value } };
        case "wa-tag-input":
            return { tagInput: { values: event.target.value, inputValue: event.target.inputValue } };
        case "wa-slider":
            return event.target.range
                ? { rangeSlider: { minValue: event.target.minValue, maxValue: event.target.maxValue } }
                : { slider: { value: event.target.value } };
        case "wa-comparison":
            return { comparison: { position: event.target.position } };
        case "wa-input":
        case "wa-time-input":
        case "wa-otp-input":
        case "wa-textarea":
            return { input: { value: event.target.value } };
        case "wa-known-date":
            return { knownDate: { value: event.target.value } };
        case "wa-number-input":
            return { numberInput: { value: event.target.value } };
        case "wa-radio-group":
            return { radioGroup: { value: event.target.value } };
        case "wa-color-picker":
            return { colorPicker: { value: event.target.value } };
        case "wa-select": {
            const value = event.target.value;
            event.target.value = value ?? [];

            if (event.target.multiple) {
                return { select: { values: value ?? [] } };
            }
            else {
                return { select: { value } };
            }
        }
        default:
            return {};
    }
}

const propertyObservers = new WeakMap();
const ratingDefaultSymbols = new WeakMap();

function clearPopoverVirtualAnchorAfterHide(event) {
    const popover = event.currentTarget;
    if (event.target !== popover || popover.open) {
        return;
    }

    if (!popover.for && !(popover.anchor instanceof Element)) {
        popover.anchor = null;
    }
    popover.removeEventListener("wa-after-hide", clearPopoverVirtualAnchorAfterHide);
}

function getLightboxItemInfo(item) {
    if (!item) {
        return null;
    }

    return {
        id: item.id,
        src: item.src,
        alt: item.resolvedAlt,
        caption: item.caption,
        type: item.type,
        thumbnail: item.thumbnailSrc,
        srcSet: item.srcset,
        sizes: item.sizes,
        width: item.width,
        height: item.height
    };
}

function roarGeneralFunction() {
    window.applyMode = function (mode) {
        document.documentElement.classList.toggle('wa-light', mode === 'light');
        document.documentElement.classList.toggle('wa-dark', mode === 'dark');
    }

    window.executeJsFunctionFromJsObject = function (element, functionName, ...params) {
        return element[functionName](...params);
    }

    window.setObjectProperty = async function (element, propertyName, value) {
        if (element.localName.includes("-")) {
            await customElements.whenDefined(element.localName);
        }

        await element.updateComplete;
        element[propertyName] = value;
    }

    window.animationSetCurrentTime = async function (element, currentTime) {
        element.roarPendingSeek?.observer?.disconnect();
        const request = element.roarPendingSeek = {};
        await customElements.whenDefined(element.localName);
        await element.updateComplete;
        await new Promise(requestAnimationFrame);

        if (element.roarPendingSeek !== request || !element.isConnected) {
            return;
        }

        if (element.name === "none" || !element.firstElementChild) {
            request.observer = new MutationObserver(() => window.animationSetCurrentTime(element, currentTime));
            request.observer.observe(element, { childList: true, attributeFilter: ["name"] });
            return;
        }

        delete element.roarPendingSeek;
        element.currentTime = currentTime;
    };

    window.selectSetGetTag = async function (element, htmlByValue) {
        await window.setObjectProperty(element, "getTag", item => Object.hasOwn(htmlByValue, item.value) ? htmlByValue[item.value] : "");
        await element.updateComplete;
    };

    window.ratingSetSymbols = async function (element, symbols) {
        await customElements.whenDefined(element.localName);
        await element.updateComplete;

        if (!ratingDefaultSymbols.has(element)) {
            ratingDefaultSymbols.set(element, element.getSymbol);
        }

        element.getSymbol = symbols == null
            ? ratingDefaultSymbols.get(element)
            : (value, isSelectedOrHovered) => symbols[value - 1]?.[isSelectedOrHovered ? 1 : 0] ?? ""; //Each symbols has 2 states, state 0 is for unselected, state 1 is for selected or hovered

        await element.updateComplete;
    };

    window.popoverSetVirtualAnchor = async function (element, bounds) {
        await customElements.whenDefined(element.localName);
        await element.updateComplete;

        if (element.for) {
            if (bounds != null) {
                throw new Error("Clear the popover's For parameter before setting a virtual anchor.");
            }
            return;
        }

        if (bounds == null) {
            element.anchor = null;
            element.removeEventListener("wa-after-hide", clearPopoverVirtualAnchorAfterHide);
        } else {
            element.anchor = {
                getBoundingClientRect: () => new DOMRect(bounds.x, bounds.y, bounds.width, bounds.height)
            };
            element.addEventListener("wa-after-hide", clearPopoverVirtualAnchorAfterHide);
        }
        await element.updateComplete;
    };

    window.lightboxGetItemDetails = async function (element, currentOnly) {
        await customElements.whenDefined("wa-lightbox");
        await element.updateComplete;
        return currentOnly ? getLightboxItemInfo(element.currentItem) : element.items.map(getLightboxItemInfo);
    };

    window.sliderSetValueFormatter = async function (element, template) {
        const formatter = template == null ? undefined : value => {
            const values = {
                value,
                min: element.min,
                max: element.max,
                minValue: element.minValue,
                maxValue: element.maxValue
            };

            return template.replace(/\{(value|min|max|minValue|maxValue)\}/g, (_, name) => String(values[name] ?? ""));
        };

        await window.setObjectProperty(element, "valueFormatter", formatter);
    };

    window.counterSetValueFormatter = async function (element, template, unitTemplates) {
        const formatter = template == null && unitTemplates == null ? undefined : (value, unit) => {
            const unitTemplate = unitTemplates?.[unit] ?? template;

            if (unitTemplate == null) {
                return String(value).padStart(2, "0");
            }

            const values = {
                value: String(value),
                paddedValue: String(value).padStart(2, "0"),
                unit
            };

            return unitTemplate.replace(/\{(value|paddedValue|unit)\}/g, (_, name) => values[name]);
        };

        await window.setObjectProperty(element, "valueFormatter", formatter);
    };

    window.numberTickerSetValueFormatter = async function (element, options) {
        let formatter;

        if (options != null) {
            const numberFormat = new Intl.NumberFormat(element.closest("[lang]")?.lang || undefined, options);
            formatter = value => numberFormat.format(value);
        }

        await window.setObjectProperty(element, "valueFormatter", formatter);
    };

    window.codeHighlighterRegisterGrammar = async function (grammarsModulePath, name, grammarJson) {
        const { registerCodeGrammar } = await import(new URL(grammarsModulePath, document.baseURI).href);
        registerCodeGrammar(name, JSON.parse(grammarJson));
    };

    window.setObjectPropertyWithJson = function (element, propertyName, jsonValue) {
        element[propertyName] = JSON.parse(jsonValue);
    }

    window.getObjectProperty = async function (element, propertyName) {
        await element.updateComplete;
        return element[propertyName];
    }

    window.toggleBooleanProperty = function (element, propertyName) {
        element[propertyName] = !element[propertyName];
    }

    window.observeProperty = function (element, propertyName, instance, methodName) {
        let observers = propertyObservers.get(element);

        if (!observers) {
            observers = [];
            propertyObservers.set(element, observers);
        }

        let previousValue = element[propertyName];

        let propertyObserver = new MutationObserver(() => {
            let currentValue = element[propertyName];

            if (currentValue === previousValue) {
                return;
            }

            previousValue = currentValue;
            instance.invokeMethodAsync(methodName, currentValue);
        });

        propertyObserver.observe(element, {
            attributes: true,
            attributeFilter: [propertyName]
        });

        let cleanupObserver = new MutationObserver(() => {
            if (!document.body.contains(element)) {
                for (const observer of observers) {
                    observer.disconnect();
                }

                propertyObservers.delete(element);
            }
        });

        cleanupObserver.observe(document.body, {
            childList: true,
            subtree: true
        });

        observers.push(propertyObserver, cleanupObserver);
    }
}

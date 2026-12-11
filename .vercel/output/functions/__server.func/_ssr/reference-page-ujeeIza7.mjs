import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { Wt as require_jsx_runtime, b as Link, p as useLocation } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as publicPaths, n as getDocument, o as useLanguage, r as getFragment } from "./reference-data-BZILpbfo.mjs";
import { n as MessageCircle, r as Menu, t as X } from "../_libs/lucide-react.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reference-page-ujeeIza7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			reference: "",
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: variant === "reference" ? cn("cursor-pointer disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4", className) : cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var imageAssets = {
	"hero-BTgP6d6R.jpg": "/assets/hero-BTgP6d6R-BTgP6d6R.jpg",
	"containers-DMfqtOcr.jpg": "/assets/containers-DMfqtOcr-DMfqtOcr.jpg",
	"sea-CgxpxGfP.jpg": "/assets/sea-CgxpxGfP-CgxpxGfP.jpg",
	"air-CwADkZN6.jpg": "/assets/air-CwADkZN6-CwADkZN6.jpg",
	"land-BGju_4kl.jpg": "/assets/land-BGju_4kl-BGju_4kl.jpg",
	"port-C3GHnPJk.jpg": "/assets/port-C3GHnPJk-C3GHnPJk.jpg",
	"warehouse-D-D6bO2K.jpg": "/assets/warehouse-D-D6bO2K-D-D6bO2K.jpg",
	"customs-e3mbyTaU.jpg": "/assets/customs-e3mbyTaU-e3mbyTaU.jpg"
};
function resolveImageSource(src) {
	const filename = src.split("/").at(-1);
	return filename ? imageAssets[filename] ?? src : src;
}
function InternalLink({ href, children, className }) {
	switch (href) {
		case "/": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			className,
			children
		});
		case "/about": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/about",
			className,
			children
		});
		case "/services": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/services",
			className,
			children
		});
		case "/contact": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/contact",
			className,
			children
		});
		case "/blog": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/blog",
			className,
			children
		});
		case "/privacy-policy": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/privacy-policy",
			className,
			children
		});
		default:
			if (href.startsWith("/blog/") && publicPaths.includes(href)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/blog/$slug",
				params: { slug: href.slice(6) },
				className,
				children
			});
			return null;
	}
}
function textOf(node) {
	return typeof node === "string" ? node : node.children.map(textOf).join("");
}
function ReferencePage() {
	const { language, setLanguage } = useLanguage();
	const { pathname } = useLocation();
	const page = getDocument(language, pathname);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [whatsappOpen, setWhatsappOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [openFaq, setOpenFaq] = (0, import_react.useState)();
	const [draft, setDraft] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		window.addEventListener("scroll", onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		setMenuOpen(false);
		setWhatsappOpen(false);
		setDraft(null);
	}, [pathname, language]);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.key === "Escape") {
				setMenuOpen(false);
				setWhatsappOpen(false);
			}
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, []);
	function submit(event) {
		event.preventDefault();
		const form = event.currentTarget;
		if (!form.reportValidity()) return;
		const lines = Array.from(form.querySelectorAll("input, textarea")).flatMap((field) => {
			if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) || !field.value.trim()) return [];
			return [`${field.parentElement?.querySelector("label")?.textContent ?? field.name}: ${field.value.trim()}`];
		});
		setDraft(`https://wa.me/963997208904?text=${encodeURIComponent(lines.join("\n"))}`);
	}
	function render(node, key = "root") {
		if (node === void 0) return null;
		if (typeof node === "string") return node;
		const { tag, attrs } = node;
		let className = typeof attrs["className"] === "string" ? attrs["className"] : "";
		const children = node.children.map((child, i) => render(child, `${key}.${i}`));
		if (tag === "a") {
			const href = String(attrs["href"] ?? "");
			if (href.startsWith("/")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InternalLink, {
				href,
				className,
				children
			}, key);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				...attrs,
				className,
				href,
				rel: "noreferrer",
				target: "_blank",
				children
			}, key);
		}
		if (tag === "button") {
			const label = textOf(node).trim();
			const code = label === "EN" ? "en" : label === "عربي" ? "ar" : label === "中文" ? "zh" : null;
			if (code) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "reference",
				className,
				"aria-pressed": language === code,
				onClick: () => setLanguage(code),
				children
			}, key);
			if (attrs["aria-label"] === "Toggle menu") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "reference",
				className,
				"aria-label": "Toggle menu",
				"aria-expanded": menuOpen,
				onClick: () => setMenuOpen(!menuOpen),
				children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 18 })
			}, key);
			if (attrs["aria-label"] === "Open WhatsApp") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "reference",
				className,
				"aria-label": "Open WhatsApp",
				"aria-expanded": whatsappOpen,
				onClick: () => setWhatsappOpen(!whatsappOpen),
				children: whatsappOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 22 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 24 })
			}, key);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "reference",
				...attrs,
				className,
				type: attrs["type"] === "submit" ? "submit" : "button",
				children
			}, key);
		}
		if (tag === "div" && node.children.length === 2) {
			const first = node.children[0];
			const second = node.children[1];
			if (first && second && typeof first !== "string" && typeof second !== "string" && first.tag === "button" && second.tag === "div" && String(second.attrs["className"]).includes("overflow-hidden")) {
				const expanded = openFaq === void 0 ? key.endsWith(".0") : openFaq === key;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "reference",
					className: String(first.attrs["className"] ?? ""),
					"aria-expanded": expanded,
					"aria-controls": `faq-${key}`,
					onClick: () => setOpenFaq(expanded ? null : key),
					children: first.children.map((child, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: i === 1 ? `faq-chevron ${expanded ? "faq-chevron-open" : ""}` : "",
						children: render(child, `${key}.question.${i}`)
					}, i))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					id: `faq-${key}`,
					hidden: !expanded,
					className: String(second.attrs["className"] ?? ""),
					children: second.children.map((child, i) => render(child, `${key}.answer.${i}`))
				})] }, key);
			}
		}
		if (tag === "header") {
			if (scrolled) className = className.replace("py-4", "py-2");
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className,
				children: [children, menuOpen && render(getFragment(language, "menu"), "menu")]
			}, key);
		}
		if (key === "header.0.0" && scrolled) className = className.replace("border-transparent bg-transparent", "border-border/60 bg-background/90 backdrop-blur-xl shadow-elegant");
		if (key === "whatsapp.0" && !whatsappOpen) return null;
		if (tag === "form") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className,
			onSubmit: submit,
			children: [children, draft && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "contact-result",
				role: "alert",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: language === "ar" ? "لم يتم إرسال رسالتك. خدمة إرسال النموذج الأصلي غير متصلة. يمكنك إرسال التفاصيل عبر واتساب." : language === "zh" ? "您的消息尚未发送。原始表单服务未连接。您可以通过 WhatsApp 发送详情。" : "Your message has not been sent. The original form delivery service is not connected. You can send your details through WhatsApp." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: draft,
					target: "_blank",
					rel: "noreferrer",
					children: [
						language === "ar" ? "إرسال التفاصيل عبر واتساب" : language === "zh" ? "通过 WhatsApp 发送详情" : "Send details through WhatsApp",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 16 })
					]
				})]
			})]
		}, key);
		if (tag === "div" && node.children.some((child) => typeof child !== "string" && child.tag === "label") && node.children.some((child) => typeof child !== "string" && (child.tag === "input" || child.tag === "textarea"))) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className,
			children: node.children.map((child, i) => {
				if (typeof child === "string") return child;
				if (child.tag === "label") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: String(child.attrs["className"] ?? ""),
					htmlFor: `field-${key}`,
					children: child.children.map((c, j) => render(c, `${key}.${i}.${j}`))
				}, i);
				if (child.tag === "input" || child.tag === "textarea") return (0, import_react.createElement)(child.tag, {
					...child.attrs,
					key: i,
					id: `field-${key}`,
					name: `field-${key}`
				});
				return render(child, `${key}.${i}`);
			})
		}, key);
		if (tag === "img") {
			const source = typeof attrs["src"] === "string" ? attrs["src"] : "";
			const imageClassName = source.endsWith("hero-BTgP6d6R.jpg") ? "hero-background-image" : source.endsWith("containers-DMfqtOcr.jpg") && key === "main.1.0.0.0.0.0" ? "about-feature-image" : "";
			return (0, import_react.createElement)(tag, {
				...attrs,
				src: resolveImageSource(source),
				className: [className, imageClassName].filter(Boolean).join(" "),
				key,
				loading: attrs["loading"] === "eager" ? "eager" : "lazy"
			});
		}
		if (tag === "div" && key === "main.1.0.0.0.0") className = `${className} about-feature-frame`;
		if (tag === "input" || tag === "br") return (0, import_react.createElement)(tag, {
			...attrs,
			className,
			key
		});
		return (0, import_react.createElement)(tag, {
			...attrs,
			className,
			key
		}, ...children);
	}
	if (!page) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "container-x pt-40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Page not found" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			children: "Home"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "reference-page",
		dir: language === "ar" ? "rtl" : "ltr",
		lang: language,
		children: [
			render(page.header, "header"),
			render(page.main, "main"),
			render(page.footer, "footer"),
			render(getFragment(language, "whatsapp"), "whatsapp")
		]
	});
}
//#endregion
export { ReferencePage as t };

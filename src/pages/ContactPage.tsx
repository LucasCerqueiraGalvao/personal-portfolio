import { useEffect, useMemo, useState, type FormEvent } from "react";
import { profile } from "../content/profile";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";

const PUBLIC_WEB3FORMS_ACCESS_KEY = "96cd8c5e-7543-4f84-84c9-b986977f1fac";
const VULNERABILITY_DISCLOSURE_MESSAGE =
    "Congratulations, you found the vulnerability. It is not a technical error; it was placed here on purpose.";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormState = { name: string; email: string; message: string };
type Status = "idle" | "sending" | "success" | "error";

function useLocalTime(timeZone: string) {
    const format = useMemo(
        () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }),
        [timeZone]
    );
    const [time, setTime] = useState(() => format.format(new Date()));

    useEffect(() => {
        const id = window.setInterval(() => setTime(format.format(new Date())), 15_000);
        return () => window.clearInterval(id);
    }, [format]);

    return time;
}

function ContactPage() {
    const { t } = useLang();
    usePageMeta(t("nav.contact"), t("contact.lede"));
    const time = useLocalTime(profile.timeZone);
    const [values, setValues] = useState<FormState>({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
    const [status, setStatus] = useState<Status>("idle");

    useEffect(() => {
        console.info(VULNERABILITY_DISCLOSURE_MESSAGE);
    }, []);

    function validate(form: FormState) {
        const next: Partial<Record<keyof FormState, string>> = {};
        if (form.name.length < 2) next.name = t("contact.validation.nameMin");
        else if (form.name.length > 50) next.name = t("contact.validation.nameMax");
        if (!EMAIL_PATTERN.test(form.email)) next.email = t("contact.validation.emailInvalid");
        if (form.message.length < 5) next.message = t("contact.validation.messageMin");
        else if (form.message.length > 1000) next.message = t("contact.validation.messageMax");
        return next;
    }

    async function onSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data: FormState = {
            name: values.name.trim(),
            email: values.email.trim(),
            message: values.message.trim(),
        };
        const invalid = validate(data);

        if (Object.keys(invalid).length > 0) {
            setErrors(invalid);
            return;
        }

        setErrors({});
        setStatus("sending");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: PUBLIC_WEB3FORMS_ACCESS_KEY,
                    subject: `Portfolio · ${data.name}`,
                    from_name: "Portfolio",
                    ...data,
                }),
            });
            const result = (await response.json()) as { success?: boolean };
            if (!response.ok || !result.success) throw new Error("Web3Forms rejected the message");
            setStatus("success");
            setValues({ name: "", email: "", message: "" });
        } catch {
            setStatus("error");
        }
    }

    function field(name: keyof FormState) {
        return {
            id: `c-${name}`,
            name,
            value: values[name],
            "aria-invalid": Boolean(errors[name]),
            "aria-describedby": errors[name] ? `c-${name}-error` : undefined,
            onChange: (event: { target: { value: string } }) => {
                setValues((current) => ({ ...current, [name]: event.target.value }));
                if (status !== "idle" && status !== "sending") setStatus("idle");
            },
        };
    }

    const contacts = [
        { label: t("contact.email"), value: profile.email, href: `mailto:${profile.email}` },
        { label: t("contact.linkedin"), value: profile.social.linkedinHandle, href: profile.social.linkedin },
        { label: t("contact.github"), value: profile.social.githubHandle, href: profile.social.github },
    ];

    return (
        <div className="bg-[radial-gradient(ellipse_50%_60%_at_15%_100%,rgb(51_0_0/0.85)_0%,rgb(10_7_7/0)_70%)]">
            <div className="mx-auto flex max-w-[1200px] flex-wrap gap-16 px-5 pb-32 pt-16 md:gap-20 md:px-8 md:pt-[120px]">
                <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-7">
                    <span className="eyebrow">{t("contact.eyebrow")}</span>
                    <h1 className="m-0 font-display text-[48px] font-normal leading-[1.04] tracking-[-0.02em] md:text-[64px]">
                        {t("contact.title")}
                    </h1>
                    <p className="m-0 max-w-[460px] text-lg leading-[1.7] text-graphite">{t("contact.lede")}</p>
                    <dl className="m-0 flex flex-col border-t border-line-strong pt-2">
                        {contacts.map((contact) => (
                            <div key={contact.label} className="flex gap-5 border-b border-line py-3.5">
                                <dt className="eyebrow w-[100px] flex-none pt-0.5">{contact.label}</dt>
                                <dd className="m-0 min-w-0 break-words">
                                    <a href={contact.href} target={contact.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="link text-[15px]">
                                        {contact.value}
                                    </a>
                                </dd>
                            </div>
                        ))}
                        <div className="flex gap-5 border-b border-line py-3.5">
                            <dt className="eyebrow w-[100px] flex-none pt-0.5">{t("contact.localTime")}</dt>
                            <dd className="m-0 flex items-start gap-2 font-mono text-[15px]">
                                <span aria-hidden="true" className="mt-[7px] size-[7px] flex-none rounded-full bg-signal shadow-[0_0_8px_rgb(255_0_0/0.8)]" />
                                <span>
                                    {time} · {profile.location} · <span className="whitespace-nowrap">UTC−3</span>
                                </span>
                            </dd>
                        </div>
                    </dl>
                </div>

                <form
                    noValidate
                    onSubmit={onSubmit}
                    className="flex min-w-0 flex-[1_1_440px] flex-col gap-5 rounded-[4px] border border-line bg-furniture p-6 md:p-9"
                >
                    {(["name", "email", "message"] as const).map((name) => (
                        <div key={name} className="flex flex-col gap-2">
                            <label htmlFor={`c-${name}`} className="eyebrow">
                                {t(name === "email" ? "contact.email" : `contact.${name}`)}
                            </label>
                            {name === "message" ? (
                                <textarea {...field(name)} rows={6} className="field resize-y" />
                            ) : (
                                <input
                                    {...field(name)}
                                    type={name === "email" ? "email" : "text"}
                                    autoComplete={name}
                                    className="field"
                                />
                            )}
                            {errors[name] && (
                                <span id={`c-${name}-error`} className="font-mono text-xs text-signal">
                                    {errors[name]}
                                </span>
                            )}
                        </div>
                    ))}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs text-graphite" aria-live="polite">
                            {status === "success"
                                ? t("contact.success")
                                : status === "error"
                                  ? t("contact.error")
                                  : t("contact.privacy")}
                        </span>
                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="min-h-11 rounded-[2px] bg-paper px-[22px] text-sm font-medium text-ink transition-colors duration-200 hover:bg-white disabled:opacity-60"
                        >
                            {status === "sending" ? t("contact.sending") : t("contact.send")}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ContactPage;

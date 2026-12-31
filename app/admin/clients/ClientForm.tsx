"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { LOGO_EXTENSIONS, type ClientDetails } from "@/lib/client-types";
import { slugify } from "@/lib/slug";
import { saveClient, type ClientFormState } from "./actions";

const EMPTY: ClientFormState = { errors: {} };

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return <button className="btn" type="submit" disabled={pending}>{pending ? "Enregistrement…" : children}</button>;
}

function FieldError({ id, children }: { id: string; children?: string }) {
  return children ? <span className="field-error" id={id}>{children}</span> : null;
}

export default function ClientForm({ client }: { client?: ClientDetails }) {
  const [{ errors }, action] = useFormState(saveClient, EMPTY);
  const [name, setName] = useState(client?.name ?? "");
  const [slug, setSlug] = useState(client?.slug ?? "");
  const [preview, setPreview] = useState<string | null>(null);
  const [description, setDescription] = useState(client?.description ?? "");
  const nextKey = useRef(client?.services.length || 1);
  const [services, setServices] = useState(() =>
    (client?.services.length ? client.services : [""]).map((value, key) => ({ key, value })),
  );
  const form = useRef<HTMLFormElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const focusLast = useRef(false);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  useEffect(() => {
    if (Object.keys(errors).length) form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [errors]);
  useEffect(() => {
    if (!focusLast.current) return;
    focusLast.current = false;
    form.current?.querySelector<HTMLInputElement>(".service-row:last-child input")?.focus();
  }, [services.length]);

  const addService = () => {
    focusLast.current = true;
    setServices((list) => [...list, { key: nextKey.current++, value: "" }]);
  };

  // Titre et liste agissent sur les lignes sélectionnées, gras sur la sélection.
  const format = (kind: "title" | "bold" | "list") => {
    const area = editor.current;
    if (!area) return;
    let { selectionStart: start, selectionEnd: end } = area;
    let replacement: string;
    if (kind === "bold") {
      replacement = `**${description.slice(start, end) || "texte"}**`;
    } else {
      start = description.lastIndexOf("\n", start - 1) + 1;
      const lineEnd = description.indexOf("\n", end);
      end = lineEnd < 0 ? description.length : lineEnd;
      const mark = kind === "title" ? "## " : "- ";
      replacement = description.slice(start, end).split("\n")
        .map((line) => (line.startsWith(mark) ? line.slice(mark.length) : mark + line.replace(/^(## |- )/, "")))
        .join("\n");
    }
    setDescription(description.slice(0, start) + replacement + description.slice(end));
    requestAnimationFrame(() => {
      area.focus();
      area.setSelectionRange(start, start + replacement.length);
    });
  };

  const logo = preview ?? client?.logoUrl;
  const address = slugify(slug || name) || "…";

  return (
    <form ref={form} action={action} className="client-form" noValidate>
      {client && <input type="hidden" name="id" value={client.id} />}
      {errors.form && <p className="errmsg" role="alert">{errors.form}</p>}
      {Object.keys(errors).length > 0 && !errors.form && (
        <p className="errmsg" role="alert">Rien n’a été enregistré. Corrigez les champs signalés.</p>
      )}

      <div className="client-form-grid">
        <div className="drop">
          <label className="field">
            <span><b>Logo</b> (obligatoire)</span>
            <input
              type="file"
              name="logo"
              accept={LOGO_EXTENSIONS.join(",")}
              aria-invalid={Boolean(errors.logo)}
              aria-describedby="logo-hint logo-error"
              onChange={(event) => {
                const file = event.target.files?.[0];
                setPreview(file ? URL.createObjectURL(file) : null);
              }}
            />
          </label>
          <FieldError id="logo-error">{errors.logo}</FieldError>
          <div className="logo-preview">{logo ? <img src={logo} alt="Aperçu du logo" /> : <span>Aperçu du logo</span>}</div>
          <p className="field-hint" id="logo-hint">
            PNG, JPG, WebP, GIF ou AVIF, 4 Mo maximum. Idéalement 800 px de large, sur fond transparent.
            {client && " Laissez vide pour garder le logo actuel."}
          </p>
          <label className="check"><input type="checkbox" name="active" defaultChecked={client?.active ?? true} /> Afficher sur le site</label>
        </div>

        <div className="stack">
          <label className="field">
            <span><b>Nom de l’entreprise</b> (obligatoire)</span>
            <input name="name" value={name} maxLength={120} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby="name-error" />
            <FieldError id="name-error">{errors.name}</FieldError>
          </label>
          <label className="field">
            <span><b>Adresse de la page</b></span>
            <input name="slug" value={slug} maxLength={120} placeholder={slugify(name) || "générée à partir du nom"} onChange={(event) => setSlug(event.target.value)} aria-invalid={Boolean(errors.slug)} aria-describedby="slug-hint slug-error" />
            <FieldError id="slug-error">{errors.slug}</FieldError>
            <small id="slug-hint">
              /clients/{address}
              {client ? " · la modifier rend l’ancienne adresse introuvable." : " · laissez vide pour la générer à partir du nom."}
            </small>
          </label>
          <label className="field">
            <span><b>Accroche</b></span>
            <input name="tagline" defaultValue={client?.tagline} maxLength={160} aria-describedby="tagline-hint" />
            <small id="tagline-hint">Une phrase courte, affichée sur la page « Nos clients ».</small>
          </label>
          <label className="field">
            <span><b>Site web</b></span>
            <input name="website" inputMode="url" defaultValue={client?.website ?? ""} maxLength={300} placeholder="https://www.exemple.com" aria-invalid={Boolean(errors.website)} aria-describedby="website-error" />
            <FieldError id="website-error">{errors.website}</FieldError>
          </label>

          <div className="field">
            <label htmlFor="client-description"><b>Description complète</b></label>
            <div className="editor-tools" role="group" aria-label="Mise en forme">
              <button type="button" onClick={() => format("title")}>Titre</button>
              <button type="button" onClick={() => format("bold")}><b>Gras</b></button>
              <button type="button" onClick={() => format("list")}>Liste</button>
            </div>
            <textarea ref={editor} id="client-description" name="description" rows={10} maxLength={10000} value={description} onChange={(event) => setDescription(event.target.value)} aria-describedby="description-hint" />
            <small id="description-hint">Laissez une ligne vide entre deux paragraphes. Les boutons ajoutent ## (titre), ** (gras) ou - (liste).</small>
          </div>

          <fieldset className="services-field">
            <legend>Services et spécialités</legend>
            {services.map((service, index) => (
              <div className="service-row" key={service.key}>
                <input
                  name="services"
                  value={service.value}
                  maxLength={160}
                  aria-label={`Service ${index + 1}`}
                  onChange={(event) => setServices((list) => list.map((item) => (item.key === service.key ? { ...item, value: event.target.value } : item)))}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter") return;
                    event.preventDefault();
                    addService();
                  }}
                />
                <button type="button" className="ic" aria-label={`Retirer le service ${index + 1}`} onClick={() => setServices((list) => list.filter((item) => item.key !== service.key))}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
                </button>
              </div>
            ))}
            <button type="button" className="admin-secondary-link" onClick={addService}>Ajouter un service</button>
          </fieldset>

          <div className="form-actions">
            <SubmitButton>{client ? "Enregistrer les modifications" : "Ajouter le client"}</SubmitButton>
            <Link className="btn-cancel" href="/admin/clients">Annuler</Link>
          </div>
        </div>
      </div>
    </form>
  );
}

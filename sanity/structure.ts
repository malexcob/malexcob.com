import type { ComponentType } from "react";
import { CaseIcon } from "@sanity/icons/Case";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { SearchIcon } from "@sanity/icons/Search";
import type { StructureResolver } from "sanity/structure";
import { LANGUAGES } from "./schemaTypes/shared";

/** Studio sidebar (D-003): Settings, SEO, Content. */
export const structure: StructureResolver = (S) => {
  const singleton = (type: string, id: string, title: string, template?: string) => {
    const doc = S.document().schemaType(type).documentId(id).title(title);
    return S.listItem().title(title).id(id).child(template ? doc.initialValueTemplate(template) : doc);
  };

  const perLanguageSingleton = (type: string, title: string) =>
    S.listItem()
      .title(title)
      .child(
        S.list()
          .title(title)
          .items(LANGUAGES.map((lang) => singleton(type, `${type}-${lang.id}`, `${lang.title} (${lang.id})`, `${type}-${lang.id}-template`))),
      );

  const perLanguageList = (type: string, title: string, icon: ComponentType) =>
    S.listItem()
      .title(title)
      .icon(icon)
      .child(
        S.list()
          .title(title)
          .items(
            LANGUAGES.map((lang) =>
              S.listItem()
                .title(`${lang.title} (${lang.id})`)
                .child(
                  S.documentTypeList(type)
                    .title(`${title} · ${lang.title}`)
                    .filter("_type == $type && language == $language")
                    .params({ type, language: lang.id })
                    .initialValueTemplates([S.initialValueTemplateItem(`${type}-${lang.id}`)])
                    .defaultOrdering(type === "project" ? [{ field: "order", direction: "asc" }] : [{ field: "_updatedAt", direction: "desc" }]),
                ),
            ),
          ),
      );

  return S.list()
    .title("malexcob")
    .items([
      S.listItem()
        .title("Settings")
        .child(
          S.list()
            .title("Settings")
            .items([
              singleton("siteSettings", "siteSettings", "Site settings"),
              singleton("profile", "profile", "Profile"),
              perLanguageSingleton("menu", "Menu"),
              perLanguageSingleton("footer", "Footer"),
            ]),
        ),
      S.listItem()
        .title("SEO")
        .icon(SearchIcon)
        .child(S.list().title("SEO").items([perLanguageList("pageSeo", "Page SEO", SearchIcon)])),
      S.listItem()
        .title("Content")
        .icon(DocumentTextIcon)
        .child(S.list().title("Content").items([perLanguageList("article", "Articles", DocumentTextIcon), perLanguageList("project", "Projects", CaseIcon)])),
    ]);
};

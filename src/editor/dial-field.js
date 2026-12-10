// Champ « Organisation des cadrans » de la brique Système : des groupes de cadrans
// (une taille par groupe), remplis par glisser-déposer depuis la réserve.
import { api } from "../api.js";
import { clone, el } from "../util.js";

/**
 * @param def    { catalog(api, options), auto(catalog), sizes: [[clé, libellé, par ligne]] }
 * @param value  groupes enregistrés ([] = disposition automatique)
 * @param opts   options courantes de la brique (mesures cochées, disques…)
 */
export function dialGroupsControl(def, value, emit, id, opts) {
  let saved = Array.isArray(value) ? clone(value) : [];
  let groups = [];
  let catalog = [];
  let catKey = "";
  let dragId = null;
  const node = el("div", { class: "dg", id });
  const status = el("div", { class: "field-hint" });

  const isAuto = () => !saved.length;
  const names = () => new Map(catalog.map((c) => [c.id, c.name]));
  const commit = () => {
    saved = clone(groups);
    emit(clone(groups));
    render();
  };

  /** Déplace `id` dans le groupe `gi` (−1 = réserve), avant l'élément `before` s'il est donné. */
  const move = (cid, gi, before = null) => {
    for (const g of groups) g.items = g.items.filter((x) => x !== cid);
    if (gi >= 0) {
      const items = groups[gi].items;
      const at = before ? items.indexOf(before) : -1;
      items.splice(at < 0 ? items.length : at, 0, cid);
    }
    commit();
  };

  const chip = (cid, name, gi) => {
    const c = el("span", { class: "dg-chip", draggable: "true", title: gi < 0 ? "Glisser dans un groupe (ou cliquer : dernier groupe)" : "Glisser pour déplacer" }, name);
    if (gi >= 0) {
      c.append(el("button", { class: "dg-x", title: "Ne plus afficher", onclick: (e) => (e.stopPropagation(), move(cid, -1)) }, "×"));
    } else {
      c.addEventListener("click", () => {
        if (!groups.length) groups.push({ size: "small", items: [] });
        move(cid, groups.length - 1);
      });
    }
    c.addEventListener("dragstart", (e) => {
      dragId = cid;
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", cid);
      c.classList.add("dragging");
    });
    c.addEventListener("dragend", () => {
      dragId = null;
      c.classList.remove("dragging");
      node.querySelectorAll(".over").forEach((x) => x.classList.remove("over"));
    });
    c.dataset.id = cid;
    return c;
  };

  const zone = (gi, kids) => {
    const z = el("div", { class: `dg-zone${gi < 0 ? " pool" : ""}` }, ...kids);
    z.addEventListener("dragover", (e) => {
      if (!dragId) return;
      e.preventDefault();
      z.classList.add("over");
    });
    z.addEventListener("dragleave", (e) => !z.contains(e.relatedTarget) && z.classList.remove("over"));
    z.addEventListener("drop", (e) => {
      e.preventDefault();
      const cid = dragId || e.dataTransfer.getData("text/plain");
      const target = e.target.closest?.(".dg-chip");
      const before = target && target.dataset.id !== cid ? target.dataset.id : null;
      if (cid) move(cid, gi, before);
    });
    return z;
  };

  const render = () => {
    if (!catalog.length) {
      node.replaceChildren(status);
      return;
    }
    const n = names();
    groups = isAuto() ? def.auto(catalog) : clone(saved);
    const placed = new Set(groups.flatMap((g) => g.items));
    const rows = groups.map((g, gi) => {
      const size = el("select", { class: "dg-size", "aria-label": "Taille des cadrans" }, ...def.sizes.map(([k, l, per]) => el("option", { value: k }, `${l} (${per} par ligne)`)));
      size.value = g.size || "small";
      size.addEventListener("change", () => {
        g.size = size.value;
        commit();
      });
      const swap = (d) => {
        const j = gi + d;
        if (j < 0 || j >= groups.length) return;
        [groups[gi], groups[j]] = [groups[j], groups[gi]];
        commit();
      };
      const del = () => {
        groups.splice(gi, 1);
        commit();
      };
      const chips = g.items.filter((x) => n.has(x)).map((x) => chip(x, n.get(x), gi));
      return el(
        "div",
        { class: "dg-group" },
        el("div", { class: "dg-head" },
          el("span", { class: "dg-num" }, `Groupe ${gi + 1}`),
          size,
          el("button", { class: "btn-icon", title: "Monter", disabled: gi === 0, onclick: () => swap(-1) }, "↑"),
          el("button", { class: "btn-icon", title: "Descendre", disabled: gi === groups.length - 1, onclick: () => swap(1) }, "↓"),
          el("button", { class: "btn-icon danger-text", title: "Supprimer le groupe (ses cadrans retournent dans la réserve)", onclick: del }, "×")),
        zone(gi, chips.length ? chips : [el("span", { class: "dg-empty" }, "Déposez des cadrans ici")]),
      );
    });
    const pool = catalog.filter((c) => !placed.has(c.id)).map((c) => chip(c.id, c.name, -1));
    const add = el("button", { class: "btn", onclick: () => (groups.push({ size: "medium", items: [] }), commit()) }, "+ Groupe");
    const reset = el("button", { class: "btn", disabled: isAuto(), title: "CPU et réseau en grands compteurs, le reste en petits", onclick: () => ((saved = []), emit([]), render()) }, "Automatique");
    node.replaceChildren(
      ...(isAuto() ? [el("div", { class: "field-hint" }, "Disposition automatique : modifiez-la pour la personnaliser.")] : []),
      ...rows,
      el("div", { class: "dg-tools" }, add, reset),
      el("div", { class: "dg-pool-title" }, "Non affichés"),
      zone(-1, pool.length ? pool : [el("span", { class: "dg-empty" }, "Tous les cadrans sont placés")]),
    );
  };

  /** Le catalogue dépend des mesures cochées et des disques : rechargé quand ils changent. */
  const load = async (o) => {
    const key = JSON.stringify([o?.metrics, o?.disks]);
    if (key === catKey) return;
    catKey = key;
    status.textContent = "Recherche des capteurs…";
    try {
      catalog = await def.catalog(api, o || {});
      status.textContent = catalog.length ? "" : "Aucun cadran : cochez des informations à afficher ci-dessus.";
    } catch (e) {
      catalog = [];
      status.textContent = "Capteurs indisponibles : " + e;
    }
    render();
  };
  load(opts);

  return {
    node,
    set: (v, o) => {
      const next = Array.isArray(v) ? v : [];
      if (JSON.stringify(next) !== JSON.stringify(saved)) {
        saved = clone(next);
        render();
      }
      if (o) load(o);
    },
  };
}

import { createAdmissionPackageFacet } from "@hypit/hypit/admission";
import { createProducerPackageFacet } from "@hypit/hypit/producer";
import { assertAttributes, assertEmptyElement, textAttribute, createMarkupSurfaceFacet } from "@hypit/hypit/markup";
import { canonicalize, sameType } from "@hypit/hypit/protocol";
import { sealGraphFragment } from "@hypit/hypit/author";
import { compositionTypes } from "@hypit/composition";
import { mediaTypes } from "@hypit/media";
import { timelineTypes } from "@hypit/timeline";
import { spatialTypes } from "@hypit/spatial";
import { temporalTypes, assertTemporalInstantFor } from "@hypit/temporal";
import {
  resolveTemporalContext,
  resolveTemporalWindowReference,
  resolveTemporalInstantReference,
  temporalWindowAttributeNames,
  temporalWindowAttributeVocabulary,
  temporalContextAttributeVocabulary,
  temporalInstantAttributeNames,
  temporalInstantAttributeVocabulary,
} from "@hypit/temporal/markup";
import { renderDossie } from "./render.js";

// One coordinated scene: the whole case file shares camera, grain, transitions and the clue counter.
const module = { name: "@arquivo/dossie", version: "1" };
const type = (name) => ({ module, name });
const producer = (name) => ({ module, name });
const port = (name, t) => ({ name, type: t });
const options = type("Options");
const events = type("Events");
const fontPorts = ["font", "mono", "serif"];
const defaults = { z: 10, caso: "007", titulo: "SOMERTON · 1948", perfil: "@arquivo.oculto012" };
const renderInputs = [
  port("timeline", timelineTypes.timeline),
  port("within", spatialTypes.frame),
  port("window", temporalTypes.window),
  ...fontPorts.map((n) => port(n, mediaTypes.fontArtifact)),
  port("options", options),
  port("events", events),
];

export const manifest = {
  format: "hypit.module@1",
  ...module,
  dependencies: [
    ...new Map(
      [
        compositionTypes.visualTrack,
        mediaTypes.fontArtifact,
        timelineTypes.timeline,
        spatialTypes.frame,
        temporalTypes.window,
        temporalTypes.instant,
      ].map((t) => [t.module.name, { module: t.module }]),
    ).values(),
  ],
  types: [{ name: "Options" }, { name: "Events" }],
  capabilities: [],
  producers: [
    { name: "empty", inputs: [], outputs: [port("events", events)], needs: [] },
    {
      name: "append",
      inputs: [port("timeline", timelineTypes.timeline), port("events", events), port("options", options), port("at", temporalTypes.instant)],
      outputs: [port("events", events)],
      needs: [],
    },
    { name: "dossie", inputs: renderInputs, outputs: [port("track", compositionTypes.visualTrack)], needs: [] },
  ],
};

const inline = (r) => {
  if (r?.value.kind !== "inline") throw Error("Dossie expects inline values");
  return r.value.value;
};
const value = (v) => ({ kind: "inline", value: canonicalize(v) });
const out = (n, v) => ({ outputs: { [n]: value(v) }, needs: {} });

const component = {
  producers: [
    { producer: producer("empty"), handler: () => out("events", []) },
    {
      producer: producer("append"),
      handler: ({ inputs: i }) => {
        const o = inline(i.options), at = inline(i.at), list = inline(i.events);
        assertTemporalInstantFor(at, { subjectId: o.id, space: inline(i.timeline) });
        if (list.some((e) => e.name === o.name)) throw Error("Beat names must be unique: " + o.name);
        return out("events", [...list, { ...o, at }]);
      },
    },
    {
      producer: producer("dossie"),
      handler: ({ inputs: i }) =>
        out(
          "track",
          renderDossie(
            inline(i.timeline),
            inline(i.within),
            inline(i.window),
            Object.fromEntries(fontPorts.map((n) => [n, inline(i[n])])),
            inline(i.options),
            inline(i.events),
          ),
        ),
    },
  ],
};

function decode({ element, resolveReference }) {
  assertAttributes(element, ["id", "timeline", "within", ...fontPorts, ...Object.keys(defaults), ...temporalWindowAttributeNames]);
  const id = textAttribute(element, "id");
  const context = resolveTemporalContext({ element, resolveReference });
  const window = resolveTemporalWindowReference({ element, resolveReference });
  const ref = (n, t) => {
    const raw = element.attributes[n];
    if (typeof raw !== "object" || raw.kind !== "reference") throw Error(n + " must be a reference");
    const r = resolveReference(raw.path);
    if (!r || !sameType(r.type, t)) throw Error(n + " has the wrong type");
    return r.ref;
  };
  const opts = { id };
  for (const [n, d] of Object.entries(defaults)) {
    const v = element.attributes[n];
    if (v !== undefined && typeof v !== "string") throw Error(n + " must be literal");
    opts[n] = typeof d === "number" ? Number(v ?? d) : (v ?? d);
  }
  if (!Number.isSafeInteger(opts.z)) throw Error("z must be an integer");
  const records = [{ id: id + ".options", type: options, value: value(opts), range: element.range }];
  const inputs = renderInputs.filter((p) => p.name !== "events");
  const bindings = {
    timeline: context.timeline.ref,
    within: ref("within", spatialTypes.frame),
    window: window.ref,
    options: { kind: "record", id: id + ".options" },
  };
  for (const n of fontPorts) bindings[n] = ref(n, mediaTypes.fontArtifact);
  const input = (name) => ({ kind: "fragment-input", name });
  const op = (operation) => ({ kind: "fragment-operation", operation });
  const operations = [{ id: "empty", producer: producer("empty"), inputs: {}, result: { kind: "output", name: "events" } }];
  let prev = "empty";
  let count = 0;
  for (const ch of element.children) {
    if (ch.kind === "text") {
      if (ch.value.trim()) throw Error("Dossie accepts Beat children only");
      continue;
    }
    if (ch.name.split(":").at(-1) !== "Beat") throw Error("Dossie accepts Beat children only");
    assertAttributes(ch, ["name", ...temporalInstantAttributeNames]);
    assertEmptyElement(ch);
    const name = textAttribute(ch, "name");
    const key = "beat" + ++count;
    const eid = id + "." + key;
    const at = resolveTemporalInstantReference({ element: ch, resolveReference });
    records.push({ id: eid + ".options", type: options, value: value({ id: eid, name }), range: ch.range });
    inputs.push(port(key, options), port(key + "-at", temporalTypes.instant));
    bindings[key] = { kind: "record", id: eid + ".options" };
    bindings[key + "-at"] = at.ref;
    operations.push({
      id: key,
      producer: producer("append"),
      inputs: { timeline: input("timeline"), events: op(prev), options: input(key), at: input(key + "-at") },
      result: { kind: "output", name: "events" },
    });
    prev = key;
  }
  operations.push({
    id: "render",
    producer: producer("dossie"),
    inputs: {
      ...Object.fromEntries(renderInputs.filter((p) => p.name !== "events").map((p) => [p.name, input(p.name)])),
      events: op(prev),
    },
    result: { kind: "output", name: "track" },
  });
  const fragment = sealGraphFragment({
    inputs,
    operations,
    exports: [{ name: "visual", type: compositionTypes.visualTrack, root: op("render") }],
  });
  return {
    records,
    fragments: [fragment],
    components: [{ id, fragment: fragment.id, inputs: bindings, outputs: { visual: id + ".visual" }, range: element.range }],
    exports: [id + ".visual"],
  };
}

export const hypitPackage = {
  format: "hypit.package@1",
  modules: [{ manifest }],
  facets: [
    createProducerPackageFacet(component),
    createAdmissionPackageFacet(component),
    createMarkupSurfaceFacet({
      module,
      declaration: {
        name: "dossie",
        tag: "Dossie",
        mode: "structured",
        outputs: [options, events, compositionTypes.visualTrack],
        vocabulary: {
          summary: "Case-file scene for Arquivo Oculto: dark desk, papers, stamps and typewriter reveals driven by named word beats.",
          attributes: [
            ...temporalContextAttributeVocabulary,
            ...temporalWindowAttributeVocabulary,
            ...["id", "within", ...fontPorts].map((name) => ({ name, kind: "expression", required: true, summary: name })),
            ...Object.keys(defaults).map((name) => ({ name, kind: "literal", required: false, summary: name })),
          ],
          children: [
            {
              tag: "Beat",
              cardinality: "many",
              summary: "Named absolute event (normally a projected Script Moment) that drives one reveal.",
              attributes: [{ name: "name", kind: "literal", required: true, summary: "Beat name" }, ...temporalInstantAttributeVocabulary],
            },
          ],
          ports: [{ name: "visual", type: compositionTypes.visualTrack, summary: "The complete case-file scene" }],
        },
      },
      handler: decode,
    }),
  ],
};
export default hypitPackage;

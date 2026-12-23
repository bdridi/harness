// @ts-check
// ADAPT THIS FILE FIRST. It is your team's picture of its own project: where each kind of
// module sits on the board. The agent only names a zone for each module it shows
// (`checkout : application`); everything spatial comes from here.
//
//   flow    which way your architecture reads.
//             "right"  left to right: a hexagon, a pipeline, application → domain → spi.
//                      Zones follow each other along x; peer lanes stack downward.
//             "down"   top to bottom: three layers, core above what supports it.
//                      Zones follow each other along y; peer lanes stack rightward.
//
//   zones   the regions of your picture, by the name the agent writes in the scene.
//             at     the zone's wished centre [x, y], in board units. Rough is fine:
//                    boxes land near it and nudge each other off when they overlap.
//             label  what the board writes beside the zone; the zone's name when left out.
//
// Sizes to place zones by: a closed box is about 150 × 64, an open one grows with its code
// (often 600 wide); lanes stack 260 apart. Along the flow, 700 between two zones leaves an
// open box room without pushing its neighbours far.
//
//
//   architecture   how the layers of each bounded context are drawn, when the scene names contexts:
//             "hexagon"  the domain inside the application, what drives it outside on the left,
//                        what it drives outside on the right, the ports on the border. Its zones: api,
//                        entry-ports, application, domain, ports (the exit ones), spi. With nothing
//                        outside nor on the border, the context gets bands.
//             "onion"    rings, the core in the centre. `rings` names them, outermost first; without it:
//                        infrastructure, application, domain-services, domain.
//             "layers"   one band per zone, left to right in the order below.
//           It is a wish: a context whose boxes sit in other zones gets bands, one with no zone a
//           plain frame. A scene may say otherwise with a line `architecture layers`,
//           or `architecture onion : infrastructure > application > domain`.
//
// A three-layer project would read:
//   flow: "down",
//   zones: { api: { at: [0, 0] }, service: { at: [0, 300] }, persistence: { at: [0, 600] } }

/** @type {import("./src/types.js").Grammar} */
export const grammar = {
  flow: "right",
  architecture: "hexagon",
  zones: {
    api: { at: [-650, 0], label: "api" },
    "entry-ports": { at: [-350, 0], label: "entry ports" },
    application: { at: [0, 0], label: "application" },
    domain: { at: [750, 0], label: "domain" },
    ports: { at: [1100, 0], label: "ports" },
    spi: { at: [1400, 0], label: "spi" },
  },
};

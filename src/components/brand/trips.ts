/**
 * Sample trips the sign-in illustration cycles through.
 * Coordinates are in the 520×340 SVG viewBox; the coast always sits on the right,
 * roughly matching Odisha's geography (inland west, Bay of Bengal east).
 * Routes and roads are deliberately winding — each trip has its own shape.
 */
export type Place = {
  name: string;
  time: string;
  /** Label anchor position. */
  lx: number;
  ly: number;
  anchor?: "start" | "end";
};

export type Trip = {
  ref: string;
  from: Place;
  to: Place;
  /** Route the car drives along (first point = start, last point = end). */
  route: string;
  start: [number, number];
  end: [number, number];
  /** Background road network for this view. */
  roads: string;
  /** Smaller lanes drawn fainter than the main roads. */
  lanes: string;
  coast: string;
  waves: string;
};

export const TRIPS: Trip[] = [
  {
    ref: "BK-2481",
    from: { name: "Bhubaneswar", time: "07:00", lx: 86, ly: 312 },
    to: { name: "Puri", time: "09:10", lx: 430, ly: 58, anchor: "end" },
    route:
      "M70 286 C104 306 122 256 150 246 S196 264 220 226 S250 172 296 180 S336 158 348 128 S394 100 412 78",
    start: [70, 286],
    end: [412, 78],
    roads:
      "M0 66 C70 52 130 92 214 72 S372 48 520 80 M0 246 C70 230 130 268 224 252 S384 228 520 258 M142 0 C126 70 162 140 138 214 S156 300 140 340 M302 0 C286 60 322 120 300 196 S318 292 298 340",
    lanes: "M0 160 C60 150 90 178 150 166 S240 142 300 160 M200 340 C210 300 190 280 214 250 M380 0 C372 40 396 70 380 120",
    coast: "M440 0 C478 80 446 150 498 214 C526 250 508 300 520 340",
    waves: "M470 120 q6 -5 12 0 t12 0 M486 270 q6 -5 12 0 t12 0",
  },
  {
    ref: "BK-2484",
    from: { name: "Cuttack", time: "06:30", lx: 50, ly: 36 },
    to: { name: "Konark", time: "08:40", lx: 418, ly: 322, anchor: "end" },
    route:
      "M80 60 C118 40 142 100 172 110 S222 88 242 140 S280 212 330 200 S382 240 398 262 S418 298 430 290",
    start: [80, 60],
    end: [430, 290],
    roads:
      "M0 112 C90 90 160 138 260 110 S420 86 520 104 M0 298 C110 318 210 276 320 302 S460 320 520 296 M198 0 C220 80 172 150 204 224 S186 300 200 340 M362 0 C346 90 380 170 356 250 S372 310 362 340",
    lanes: "M0 210 C70 196 120 228 190 212 M260 0 C250 30 276 60 262 100 M280 340 C296 300 268 270 300 240",
    coast: "M452 0 C472 70 442 140 482 200 C512 250 492 300 517 340",
    waves: "M476 90 q6 -5 12 0 t12 0 M492 236 q6 -5 12 0 t12 0",
  },
  {
    ref: "BK-2479",
    from: { name: "Bhubaneswar", time: "05:00", lx: 58, ly: 88 },
    to: { name: "Chilika", time: "08:20", lx: 404, ly: 328, anchor: "end" },
    route:
      "M70 110 C110 88 132 152 162 162 S192 140 212 190 S252 252 300 238 S352 280 370 300 S402 312 410 298",
    start: [70, 110],
    end: [410, 298],
    roads:
      "M0 58 C80 74 170 40 270 62 S420 82 520 56 M0 202 C90 184 180 224 290 200 S440 186 520 204 M118 0 C136 70 100 140 126 210 S108 300 122 340 M282 0 C300 100 258 170 290 250 S272 316 286 340",
    lanes: "M0 280 C60 266 110 300 180 284 M200 0 C192 40 214 70 198 110 M340 120 C380 110 400 140 430 128",
    coast: "M432 0 C472 90 452 160 472 230 C487 280 472 310 502 340",
    waves: "M462 140 q6 -5 12 0 t12 0 M488 300 q6 -5 12 0 t12 0",
  },
  {
    ref: "BK-2497",
    from: { name: "Airport", time: "15:00", lx: 70, ly: 288 },
    to: { name: "Gopalpur", time: "20:10", lx: 448, ly: 128, anchor: "end" },
    route:
      "M60 254 C90 282 130 230 160 236 S210 272 240 232 S282 180 322 196 S372 212 390 178 S420 150 440 152",
    start: [60, 254],
    end: [440, 152],
    roads:
      "M0 88 C100 118 200 62 320 92 S460 70 520 90 M0 292 C120 312 240 268 360 296 S480 314 520 300 M168 0 C150 90 190 160 166 240 S182 310 170 340 M332 0 C320 70 352 150 328 230 S346 310 334 340",
    lanes: "M40 0 C52 40 30 80 48 130 M0 190 C60 176 100 206 150 192 M240 340 C252 310 230 290 256 262",
    coast: "M458 0 C488 70 452 140 492 210 C517 250 502 300 520 340",
    waves: "M480 70 q6 -5 12 0 t12 0 M494 268 q6 -5 12 0 t12 0",
  },
  {
    ref: "BK-2495",
    from: { name: "Bhubaneswar", time: "05:00", lx: 126, ly: 328 },
    to: { name: "Simlipal", time: "11:40", lx: 396, ly: 42 },
    route:
      "M110 300 C80 272 150 252 160 228 S140 182 190 170 S252 150 240 112 S270 62 320 76 S370 72 382 56",
    start: [110, 300],
    end: [382, 56],
    roads:
      "M0 122 C90 104 200 146 300 120 S440 100 520 126 M0 238 C110 220 210 262 320 236 S450 214 520 240 M90 0 C108 80 72 160 98 240 S82 310 96 340 M262 0 C246 90 280 170 256 250 S274 316 262 340",
    lanes: "M0 40 C60 30 100 56 160 44 M340 340 C352 300 330 280 356 250 M180 0 C172 30 194 60 178 90",
    coast: "M462 0 C492 60 472 150 502 220 C520 270 507 310 520 340",
    waves: "M484 120 q6 -5 12 0 t12 0 M496 290 q6 -5 12 0 t12 0",
  },
];

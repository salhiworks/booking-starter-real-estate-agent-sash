/**
 * The floor plan of the walk (src/components/Walk.tsx), in the units of its drawing: 400 wide, 620 high, the garden
 * at the top and the street at the bottom. To use another house, change the rooms here and the walls and furniture in
 * Walk.tsx. `id` picks the text and the picture (walk.<id>, walk.<id>Image in src/content/site.ts).
 */
export type RoomId = 'steps' | 'hall' | 'front' | 'bedroom' | 'kitchen' | 'garden';

export interface Room {
  id: RoomId;
  name: string;
  /** The room's floor: x, y, width, height. */
  box: readonly [number, number, number, number];
  /** Where the walker stands, and which way they look (degrees, 0 = towards the garden). */
  stand: readonly [number, number, number];
}

/** In walking order: from the street to the garden. */
export const ROOMS: readonly Room[] = [
  { id: 'steps', name: 'Front steps', box: [20, 470, 360, 130], stand: [200, 578, 0] },
  { id: 'hall', name: 'Hall', box: [152, 216, 96, 254], stand: [208, 436, 0] },
  { id: 'front', name: 'Front room', box: [20, 216, 132, 254], stand: [120, 300, 215] },
  { id: 'bedroom', name: 'Bedroom', box: [248, 216, 132, 254], stand: [276, 300, 130] },
  { id: 'kitchen', name: 'Kitchen', box: [20, 112, 360, 104], stand: [176, 190, 300] },
  { id: 'garden', name: 'Garden', box: [20, 8, 360, 104], stand: [208, 92, 20] },
];

/** Every room opens off the middle of the house: a walk from one to another goes along this line. */
export const SPINE = 208;

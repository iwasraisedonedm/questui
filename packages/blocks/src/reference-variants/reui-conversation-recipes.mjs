/** @type {Record<string,Array<[string,string]>>} */
const families = {
  bubble: [
    ['Sender Alignment', 'alignment'],
    ['All Variants', 'variants'],
    ['Grouped Messages', 'groups'],
    ['Reactions', 'reactions'],
    ['Show More', 'more'],
    ['Quick Replies', 'quick'],
    ['Formatted Answer', 'format'],
  ],
  message: [
    ['Two-Sided Chat', 'alignment'],
    ['Avatars', 'avatars'],
    ['Sender & Status', 'status'],
    ['Reply Actions', 'reply'],
    ['Shared Files', 'files'],
    ['Consecutive Messages', 'groups'],
    ['Streaming Reply', 'stream'],
  ],
  'message-scroller': [
    ['Jump to Latest', 'latest'],
    ['Streaming Reply', 'stream'],
    ['Anchored Turn', 'anchor'],
    ['Opening Position', 'opening'],
    ['Load Earlier', 'earlier'],
    ['Thread Navigator', 'navigate'],
  ],
};
export const reuiConversationRecipes = Object.entries(families).flatMap(([family, entries]) =>
  entries.map(([title, mode], i) => ({ id: 'reui-' + family + '-' + (i + 1), title, spec: { mode, family } })),
);

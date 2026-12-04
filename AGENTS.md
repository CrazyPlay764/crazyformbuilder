- Keep interface translations in a client-side locale context and preserve user-authored form/content strings verbatim; switching language must not mutate stored data.
- Store rating bounds in each form field's existing JSON settings column, avoiding schema changes and preserving existing field types.
- Deleting a form soft-deletes it (deleted_at set, unpublished); only the trash's 'delete forever' removes the row, so accidental deletions are recoverable.
- Form animation choices live in the form's settings JSON under animations and are rendered from shared presets in src/lib/formAnimations.ts, so builder and public form stay in sync.

- Scope public presentation tokens under `.site-theme` so restyling the home and updates pages cannot change the builder or user-authored form themes.

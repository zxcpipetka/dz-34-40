import { createSelector } from '@reduxjs/toolkit';
import { contactsAdapter } from './contactsSlice';

export const selectFilter = state => state.filter;
export const selectIsLoading = state => state.contacts.isLoading;
export const selectContactsError = state => state.contacts.error;
export const selectContactFilter = state => state.filter;

const { selectAll: selectAllContacts } = contactsAdapter.getSelectors(
  state => state.contacts
);

export const selectContacts = createSelector(
  [selectAllContacts, selectContactFilter],
  (contacts, rawFilter) => {
    const filter = rawFilter.trim().toLowerCase();
    return contacts.filter(contact =>
      contact.name.toLowerCase().includes(filter)
    );
  }
);

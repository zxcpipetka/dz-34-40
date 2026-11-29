import { createSelector } from '@reduxjs/toolkit';
import { contactsAdapter } from './contactsSlice';

export const selectFilter = state => state.filter;
export const selectIsLoading = state => state.contacts.isLoading;
export const selectContactsError = state => state.contacts.error;

const { selectAll: selectAllContacts } = contactsAdapter.getSelectors(
  state => state.contacts
);

export const selectContacts = createSelector(
  [selectAllContacts, selectFilter],
  (contacts, rawFilter) => {
    const filter = rawFilter.trim().toLowerCase();
    return contacts.filter(contact =>
      contact.name.toLowerCase().includes(filter)
    );
  }
);

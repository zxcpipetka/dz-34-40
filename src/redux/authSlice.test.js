import { configureStore } from '@reduxjs/toolkit';
import authReducer, { login } from './authSlice';
import contactsReducer, { fetchContacts } from './contactsSlice';
import filterReducer from './filterSlice';

const originalFetch = global.fetch;

const jsonResponse = data => ({
  ok: true,
  status: 200,
  text: async () => JSON.stringify(data),
});

describe('authenticated contacts', () => {
  beforeEach(() => {
    localStorage.clear();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it('uses the login token to load and normalize private contacts', async () => {
    global.fetch
      .mockResolvedValueOnce(
        jsonResponse({
          user: { email: 'mango@mail.com' },
          token: 'test-token',
        })
      )
      .mockResolvedValueOnce(
        jsonResponse([{ id: 'contact-1', name: 'Mango', number: '123-45-67' }])
      );

    const store = configureStore({
      reducer: {
        auth: authReducer,
        contacts: contactsReducer,
        filter: filterReducer,
      },
    });

    await store.dispatch(
      login({ email: 'mango@mail.com', password: 'password123' })
    );
    await store.dispatch(fetchContacts());

    expect(global.fetch.mock.calls[1][1].headers.Authorization).toBe(
      'Bearer test-token'
    );
    expect(store.getState().contacts.ids).toEqual(['contact-1']);
    expect(store.getState().contacts.entities['contact-1']).toEqual({
      id: 'contact-1',
      name: 'Mango',
      number: '123-45-67',
    });
  });
});

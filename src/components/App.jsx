import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact, deleteContact, fetchContacts } from '../redux/contactsSlice';
import {
  selectContacts,
  selectContactsError,
  selectIsLoading,
} from '../redux/selectors';
import { setFilter } from '../redux/filterSlice';

export const App = () => {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectContactsError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  const handleSubmit = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    const number = form.elements.number.value.trim();

    if (!name || !number) {
      return;
    }

    const result = await dispatch(addContact({ name, number }));
    if (addContact.fulfilled.match(result)) {
      form.reset();
    }
  };

  return (
    <main className="app">
      <header className="page-header">
        <p className="eyebrow">PERSONAL ORGANIZER</p>
        <h1>Книга контактів</h1>
        <p className="subtitle">Усі важливі люди — в одному місці.</p>
      </header>

      <section className="panel" aria-labelledby="add-contact-title">
        <h2 id="add-contact-title">Новий контакт</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Ім&apos;я
            <input
              type="text"
              name="name"
              placeholder="Наприклад, Марія Коваль"
              autoComplete="name"
              required
            />
          </label>
          <label>
            Номер телефону
            <input
              type="tel"
              name="number"
              placeholder="+380 00 000 00 00"
              autoComplete="tel"
              required
            />
          </label>
          <button className="primary-button" type="submit" disabled={isLoading}>
            Додати контакт
          </button>
        </form>
      </section>

      <section className="contacts-section" aria-labelledby="contacts-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ВАША КОЛЕКЦІЯ</p>
            <h2 id="contacts-title">Контакти</h2>
          </div>
          <span className="contact-count">{contacts.length}</span>
        </div>

        <label className="search-field">
          <span className="visually-hidden">Пошук контакту</span>
          <span aria-hidden="true" className="search-icon">
            ⌕
          </span>
          <input
            type="search"
            placeholder="Знайти за ім’ям..."
            onChange={event => dispatch(setFilter(event.target.value))}
          />
        </label>

        {error && (
          <p className="error-message" role="alert">
            Не вдалося виконати запит: {error}
          </p>
        )}

        {isLoading && <p className="status-message">Завантаження контактів…</p>}

        {!isLoading && !error && contacts.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">
              ✳
            </span>
            <p>Контактів поки немає</p>
            <span>Додайте перший контакт за допомогою форми вище.</span>
          </div>
        )}

        {!isLoading && contacts.length > 0 && (
          <ul className="contact-list">
            {contacts.map(({ id, name, number }) => (
              <li className="contact-card" key={id}>
                <div className="avatar" aria-hidden="true">
                  {name.charAt(0).toUpperCase()}
                </div>
                <div className="contact-info">
                  <span className="contact-name">{name}</span>
                  <a className="contact-number" href={`tel:${number}`}>
                    {number}
                  </a>
                </div>
                <button
                  className="delete-button"
                  type="button"
                  aria-label={`Видалити контакт ${name}`}
                  onClick={() => dispatch(deleteContact(id))}
                >
                  Видалити
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
};
